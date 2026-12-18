
import { z } from "zod";

// Login validation
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  password: z
    .string()
    .min(1, "Password is required"),
});

// Registration validation
export const registerSchema = z.object({
  name: z.string().trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),

    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Please enter a valid email address")
      .refine(
        (email) => email.toLowerCase().endsWith("@wonderland.edu.np"),
        "Please use your official college email (@wonderland.edu.np)"
      ),

  academicDepartment: z.string()
    .min(1, "Please select your academic department"),

  password: z.string()
    .min(8, "Password must be at least 8 characters"),

  confirmPassword: z.string()
    .min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// TypeScript types inferred from schemas
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
