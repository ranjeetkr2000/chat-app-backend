import { z } from "zod";

export const postMessageSchema = z
  .object({
    text: z.string().trim().min(1).max(5000),
    receiverId: z.cuid2().optional(),
    conversationId: z.cuid2().optional(),
    replyToId: z.cuid2().optional(),
  })
  .refine((data) => data.conversationId || data.receiverId, {
    message: "Either conversationId or receiverId is required",
    path: ["conversationId"],
  });

export const getMessagesLatestSchema = z.object({
  conversationId: z.cuid2(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
});

export const getMessagesCursorSchema = z.object({
    messageId: z.cuid2(),
});

export const conversationIdSchema = z.object({
    conversationId: z.cuid2(),
    limit: z.coerce.number().int().positive().max(100).optional(),
});

