import { z } from 'zod'
import { CATEGORIES, PAYMENT_METHODS, TRANSACTION_TYPES } from '@/utils/constants/finance'
import { todayIso } from '@/utils/helpers/format-date'

const isKnownCategory = (value: string) => (CATEGORIES as readonly string[]).includes(value)

export const MAX_AMOUNT = 10_000_000

export const transactionSchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(100, 'Keep it under 100 characters'),
  amount: z
    .number({ invalid_type_error: 'Enter an amount' })
    .positive('Amount must be greater than 0')
    .max(MAX_AMOUNT, 'That amount looks too large'),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date')
    .refine((date) => date <= todayIso(), "The date can't be in the future"),
  category: z.string().refine(isKnownCategory, 'Pick a category'),
  type: z.enum(TRANSACTION_TYPES),
  paymentMethod: z.enum(PAYMENT_METHODS),
})

export type TransactionFormValues = z.infer<typeof transactionSchema>
