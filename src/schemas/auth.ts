/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 *
 * Auth Zod schemas — shared validation for login, register,
 * forgot password, and reset password forms.
 */

import * as z from "zod";

/* ─── Login ─── */
export const loginSchema = z.object({
  email: z
    .string({ error: "Email is required" })
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string({ error: "Password is required" })
    .min(6, "Password must be at least 6 characters"),
});

export type LoginSchema = z.output<typeof loginSchema>;

/* ─── Register ─── */
export const registerSchema = z
  .object({
    name: z
      .string({ error: "Name is required" })
      .min(2, "Name must be at least 2 characters"),
    email: z
      .string({ error: "Email is required" })
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string({ error: "Password is required" })
      .min(8, "Password must be at least 8 characters"),
    password_confirmation: z
      .string({ error: "Please confirm your password" })
      .min(8, "Please confirm your password"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

export type RegisterSchema = z.output<typeof registerSchema>;

/* ─── Forgot Password (Email Step) ─── */
export const forgotPasswordEmailSchema = z.object({
  email: z
    .string({ error: "Email is required" })
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export type ForgotPasswordEmailSchema = z.output<
  typeof forgotPasswordEmailSchema
>;

/* ─── Reset Password ─── */
export const resetPasswordSchema = z
  .object({
    password: z
      .string({ error: "Password is required" })
      .min(8, "Password must be at least 8 characters"),
    password_confirmation: z
      .string({ error: "Please confirm your password" })
      .min(8, "Please confirm your password"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
  });

export type ResetPasswordSchema = z.output<typeof resetPasswordSchema>;
