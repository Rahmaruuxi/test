import { z } from "zod";

// Create user schema (with password required)
export const createUserSchema = z.object({
    name: z
      .string()
      .min(1, 'Name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be less than 50 characters')
      .regex(/^[a-zA-Z\s\-'\.]+$/, 'Name can only contain letters, spaces, hyphens, apostrophes, and periods'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Invalid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(6, 'Password must be at least 6 characters')
      .max(100, 'Password must be less than 100 characters'),
    role: z.enum(['user', 'admin'], {
      required_error: 'Please select a role',
    }),
  });

// Update user schema (password optional)
export const updateUserSchema = z.object({
    name: z
      .string()
      .min(1, 'Name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be less than 50 characters')
      .regex(/^[a-zA-Z\s\-'\.]+$/, 'Name can only contain letters, spaces, hyphens, apostrophes, and periods'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Invalid email address'),
    role: z.enum(['user', 'admin'], {
      required_error: 'Please select a role',
    }),
  });