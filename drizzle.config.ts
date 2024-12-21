import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "postgresql",
    schema: "./src/lib/drizzle/schema*.ts",
    out: "./src/lib/drizzle",
    dbCredentials: {
        url: process.env.VITE_SUPABASE_CONNECTION_STRING as string,
    },
});
