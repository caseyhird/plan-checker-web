import { z } from "zod";

// TODO: Use real postgres db. Will use prisma as an ORM and 
// generate zod schemas from the prisma models.
export const projectSchema = z.object({
    id: z.string().optional(),
    userId: z.number().optional(),
    name: z.string().min(5),
    description: z.string(),
    status: z.string().optional(),
    price: z.number().optional(),
    sales: z.number().optional(),
    createdAt: z.date().optional(),
    analysis: z.string().optional(),
    images: z.array(z.any()), // TODO: get actual files
});

export type Project = typeof projectSchema;