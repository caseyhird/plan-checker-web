import { eq } from 'drizzle-orm'
import { profiles, type ProfileType } from './schema.js'
import { db } from '$lib/ent/db.server.js';

export const getProfile = async (id: string): Promise<ProfileType | null> => {
    try {
        const data = await db.select().from(profiles).where(eq(profiles.id, id));
        if (data.length === 0) {
            return null;
        }
        return data[0];
    } catch (error) {
        // TODO: handle error
        console.error(error);
        return null;
    }
};
