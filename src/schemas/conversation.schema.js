import { z } from "zod";

export const conversationSearchSchema =
    z.object({

        query: z
            .string()
            .trim()
            .min(
                1,
                "Search query is required"
            ),

    });