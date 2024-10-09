import { z } from "zod";

// TODO: Use real postgres db. Will use prisma as an ORM and 
// generate zod schemas from the prisma models.
export const newProjectSchema = z.object({
    id: z.string().optional(),
    userId: z.number().optional(),
    name: z.string(),
    description: z.string(),
    status: z.string().default("Active"),
    createdAt: z.date().default(new Date()),
    analysis: z.string().optional(),
    images: z.array(z.instanceof(File)),
});

// Override the images property since we upload actual files but after that we
// store image URLs
// TODO: look for better way to keep types in sync
export type ProjectType = {
    id?: string;
    userId?: number;
    name: string;
    description: string;
    status: string;
    creation_time: Date;
    analysis?: string;
    image_urls: string[];
};
