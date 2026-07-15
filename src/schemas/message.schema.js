import { z } from "zod";

export const postMessageSchema = z
  .object({
    text: z.string().trim().min(1).max(5000),
    receiverId: z.uuid().optional(),
    conversationId: z.uuid().optional(),
    replyToId: z.uuid().optional(),
  })
  .refine((data) => data.conversationId || data.receiverId, {
    message: "Either conversationId or receiverId is required",
    path: ["conversationId"],
  });

export const getMessagesLatestSchema = z.object({
  conversationId: z.uuid(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
});

export const getMessagesCursorSchema = z.object({
    messageId: z.uuid(),
});

export const conversationIdSchema = z.object({
    conversationId: z.uuid(),
    limit: z.coerce.number().int().positive().max(100).optional(),
});

