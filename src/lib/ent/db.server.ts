import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

export const db = drizzle(postgres(import.meta.env.VITE_SUPABASE_CONNECTION_STRING));
