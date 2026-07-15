import { z } from "zod";

export const updateMeSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name cannot be empty")
      .max(50, "Name must be at most 50 characters")
      .optional(),

    avatar: z.string().url("Avatar must be a valid URL").optional(),

    statusMessage: z
      .string()
      .trim()
      .max(100, "Status message must be at most 100 characters")
      .optional(),

    currentPassword: z.string().min(6).optional(),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100, "Password must be at most 100 characters")
      .optional(),
  })
  .refine((data) => !(data.password && !data.currentPassword), {
    message: "Current password is required",
    path: ["currentPassword"],
  });

export const searchUserSchema = z.object({
  email: z.email("Invalid email address"),
});

export const getUserSchema = z.object({
  id: z.cuid2("Invalid user id"),
});
