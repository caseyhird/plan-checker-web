import { z } from "zod";

// TODO: Use real postgres db. Will use prisma as an ORM and 
// generate zod schemas from the prisma models.
export const newProjectSchema = z.object({
    id: z.string().optional(),
    userId: z.number().optional(),
    name: z.string(),
    description: z.string(),
    status: z.string().default("Active"),
    creation_time: z.date().default(new Date()),
    analysis: z.string().optional(),
    images: z.array(z.instanceof(File)),
});
