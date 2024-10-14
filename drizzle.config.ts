import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "postgresql",
    schema: "./src/lib/ent/**/schema.ts",
    out: "./drizzle",
    dbCredentials: {
        url: process.env.VITE_SUPABASE_CONNECTION_STRING as string,
    },
});
