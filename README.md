# plan-checker-web

Web app for [Stream](https://www.caseyhird.com/blog/ai-analyze-building-plans), a project that checked building plans against zoning codes. This repository is the product UI: accounts, projects, plan uploads, a compliance checklist, and a plan viewer. Model work and the analysis server live in the sibling repo, [plan-checker-ml](https://github.com/caseyhird/plan-checker-ml).

Stream did not continue as a company. This repo is the app as it was left, with a short note below on which screens are wired up and which are shells.

## What to look at

The useful path is: sign in, open a project, read the checklist, open the plan viewer.

| Piece | Where |
| --- | --- |
| Project list, create, and share | [`src/routes/(protected)/+page.svelte`](src/routes/(protected)/+page.svelte), [`+page.server.ts`](src/routes/(protected)/+page.server.ts) |
| Checklist (complies, does not comply, needs info, N/A, error), filters, CSV and PDF export | [`src/routes/(protected)/project/[id]/+page.svelte`](src/routes/(protected)/project/[id]/+page.svelte), [`CheckListTable.svelte`](src/routes/(protected)/project/[id]/CheckListTable.svelte) |
| Plan viewer | [`src/routes/(protected)/project/[id]/annotate/+page@.svelte`](src/routes/(protected)/project/[id]/annotate/+page@.svelte) |
| Auth gate | [`src/hooks.server.ts`](src/hooks.server.ts) checks a Supabase access token on every request outside `/auth` |
| Data model | [`src/lib/drizzle/schema.ts`](src/lib/drizzle/schema.ts): profiles, projects, collaborators, checklist templates, answers, conversations, messages |
| Upload | [`src/lib/server/supabase_file_storage.ts`](src/lib/server/supabase_file_storage.ts) writes PDFs to the Supabase bucket `plan-checker-files` |
| Call into the ML service | [`src/lib/server/ml_api.ts`](src/lib/server/ml_api.ts) |

`src/lib/components/ui` is the generated component set (bits-ui / shadcn-style). The product behavior is in the routes above.

## How the two repos connect

```text
browser  ->  plan-checker-web  ->  Supabase (auth, Postgres, file storage)
                     |
                     |  POST { project_id, template_id }
                     v
              plan-checker-ml  (FastAPI)
                     |
                     |  writes checklist answers
                     v
                  Postgres
```

Creating a project uploads the PDFs, inserts a row, and, when `VITE_ML_API_USE_API` is `true`, POSTs `{ project_id, template_id }` to `{ML base URL}/{VITE_ML_API_ANALYZE_PROJECT_ENDPOINT}`. In plan-checker-ml that route is `POST /analyze-project`. The ML service loads the project and template from Supabase and writes `plan_analysis_template_item_answers`. This app reads those rows back onto the project page.

The checklist template id sent on create is a hardcoded UUID in `createProject`, not the template a user builds under `/templates`.

`/chat` streams to `POST /stream-chat` on the ML server (`VITE_ML_API_STREAM_CHAT_ENDPOINT`). That page is not linked from the header. The plan viewer sidebar posts a separate project question to `VITE_ML_API_CHAT_PROJECT_ENDPOINT`.

## Demo fixture for the plan viewer

The viewer renders the uploaded PDF with pdf.js and draws text annotations on the page. The findings in the sidebar are a saved sample analysis, checked in as [`analysis_2024-10-18_08-26-44_plans_5214DiamnondHts.json`](src/routes/(protected)/project/[id]/analysis_2024-10-18_08-26-44_plans_5214DiamnondHts.json) and imported in the viewer as `cheeseAnalysis2`. They are not loaded from the open project.

The same sample set is the sheet images under [`static/plans_5214DiamnondHts`](static/plans_5214DiamnondHts) (a plan set for 5214 Diamond Heights) and two more JSON files next to the project route: an earlier analysis run, and `example_results_combined_1918.json`. Those files are the demo fixture so the viewer can be read without a live ML run.

## What is unfinished

- The zoning lookup on the new-project form waits one second and returns a fixed set of San Francisco districts. There is no zoning API behind it.
- `/templates` can create checklist templates and items. Project creation does not use the template you just made.
- `/chat` talks to the ML stream endpoint and is not in the nav.
- Settings → Subscription is a hardcoded Premium page. Support is a static help layout (including Billing and Shipping) with no search. Notifications is a form that does not save.

## Run it locally

Requires Node, pnpm, a Supabase project, and the plan-checker-ml server if you want analysis to run.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The dev server listens on all interfaces (`vite dev --host`). Sign in at `/auth`. With `VITE_MODE=development`, the login page shows two dev-login buttons that use `VITE_DEV_LOGIN_EMAIL` and `VITE_DEV_LOGIN_EMAIL_2`.

Copy `.env.example` and fill in:

| Variable | Role |
| --- | --- |
| `VITE_MODE` | `development` shows the dev-login buttons |
| `VITE_SHOW_TEST_DATA` | Present in the env file; unused by the app |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_API_KEY` | Supabase key used to create the server client |
| `VITE_SUPABASE_CONNECTION_STRING` | Postgres connection string for Drizzle |
| `VITE_DEV_LOGIN_EMAIL`, `VITE_DEV_LOGIN_PASSWORD` | First dev account |
| `VITE_DEV_LOGIN_EMAIL_2`, `VITE_DEV_LOGIN_PASSWORD_2` | Second dev account |
| `VITE_ML_API_USE_API` | `true` sends new projects to the ML service |
| `VITE_ML_API_USE_LOCAL` | `true` uses `VITE_LOCAL_ML_API_URL` instead of `VITE_ML_API_URL` for analysis and for `/chat` |
| `VITE_LOCAL_ML_API_URL`, `VITE_ML_API_URL` | ML server base URLs, no trailing path |
| `VITE_ML_API_ANALYZE_PROJECT_ENDPOINT` | Path on the ML server. The FastAPI app exposes `analyze-project` |
| `VITE_ML_API_STREAM_CHAT_ENDPOINT` | Path for `/chat`. The FastAPI app exposes `stream-chat` |
| `VITE_ML_API_CHAT_PROJECT_ENDPOINT` | Path the plan-viewer sidebar posts questions to |

`VITE_SUPABASE_CONNECTION_STRING`, `VITE_SUPABASE_API_KEY`, and the dev-login passwords are server-only. They are read from `+page.server.ts`, `src/lib/db/db.server.ts`, and `src/lib/auth/supabase.server.ts`. The `VITE_` prefix is what Vite uses for client-public variables. These names keep that prefix, and nothing in client code reads the connection string or the passwords. Treat the values as secrets anyway. `.env` is gitignored.

The SQL in [`src/lib/drizzle/0000_lucky_risque.sql`](src/lib/drizzle/0000_lucky_risque.sql) was generated by introspecting an existing Supabase database, and the statements are commented out. It is a picture of the schema, not a migration you can apply with one command. The app expects that schema, including Supabase `auth.users`, already in place, plus the storage bucket `plan-checker-files`.

Start the ML server from plan-checker-ml (`server.py`) when `VITE_ML_API_USE_API=true`.

## Stack

SvelteKit 2, Svelte 5, Tailwind, bits-ui components, Drizzle ORM, Supabase (auth, Postgres, storage), pdf.js and pdf-lib for the plan viewer.
