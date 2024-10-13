import { pgTable, text, uuid, timestamp, json } from "drizzle-orm/pg-core";

// NOTE: keep in sync with supabase schema
export const projects = pgTable('projects', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name'),
    description: text('description'),
    creation_time: timestamp('creation_time'),
    analysis: json('analysis'),
    image_urls: text('image_urls').array(),
});

export type ProjectType = typeof projects.$inferSelect;
export type NewProjectType = typeof projects.$inferInsert;
// id is required, all other fields are optional
export type UpdateProjectType = Partial<Omit<NewProjectType, 'id'>> & { id: string };
