import { z } from 'zod'

export const transactionSchema = z.object({
  description: z.string().min(1, 'Description is required').max(100),
  amount: z.number().min(0.01, 'Amount must be greater than 0'),
  date: z.string().min(1, 'Date is required'),
  category: z.string().min(1, 'Category is required'),
  type: z.enum(['EXPENSE', 'INCOME'], { required_error: 'Type is required' }),
  paymentMethod: z.enum(
    ['CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'BANK_TRANSFER', 'DIGITAL_WALLET', 'UPI', 'NET_BANKING'],
    { required_error: 'Payment method is required' }
  ),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
