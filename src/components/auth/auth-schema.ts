import { z } from 'zod'

const email = z.string().trim().min(1, 'Email is required').email('Enter a valid email')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required'),
})

// Limits match the server: bcrypt only reads the first 72 bytes of a password
export const signupSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(60, 'Keep it under 60 characters'),
  email,
  password: z.string().min(8, 'Use at least 8 characters').max(72, 'Use 72 characters or fewer'),
})

export type LoginValues = z.infer<typeof loginSchema>
export type SignupValues = z.infer<typeof signupSchema>
