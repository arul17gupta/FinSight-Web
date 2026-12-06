import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { transactionSchema, type TransactionFormData } from './schemas/transactionSchema'
import type { Transaction } from './TransactionService'

const CATEGORIES = [
  'Food', 'Transport', 'Shopping', 'Entertainment',
  'Utilities', 'Housing', 'Healthcare', 'Education', 'Income', 'Others',
]

interface TransactionFormProps {
  initial?: Partial<Transaction>
  onSubmit: (transaction: Omit<Transaction, 'id'>) => Promise<void>
  onCancel: () => void
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ initial, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      description: initial?.description ?? '',
      amount: initial?.amount ?? 0,
      date: initial?.date ?? new Date().toISOString().split('T')[0],
      category: initial?.category ?? '',
      type: initial?.type ?? 'EXPENSE',
      paymentMethod: initial?.paymentMethod ?? 'UPI',
    },
  })

  const txType = watch('type')
  const paymentMethod = watch('paymentMethod')
  const category = watch('category')

  const onFormSubmit = async (data: TransactionFormData) => {
    await onSubmit(data as Omit<Transaction, 'id'>)
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description" className="text-sm text-muted-foreground">Description *</Label>
        <Input
          id="description"
          placeholder="e.g. Swiggy lunch order"
          className="bg-muted/50 border-border"
          {...register('description')}
        />
        {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
      </div>

      {/* Amount + Type row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="amount" className="text-sm text-muted-foreground">Amount (₹) *</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            className="bg-muted/50 border-border"
            {...register('amount', { valueAsNumber: true })}
          />
          {errors.amount && <p className="text-xs text-destructive">{errors.amount.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm text-muted-foreground">Type *</Label>
          <Select value={txType} onValueChange={(v) => setValue('type', v as 'EXPENSE' | 'INCOME')}>
            <SelectTrigger className="bg-muted/50 border-border">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="EXPENSE">💸 Expense</SelectItem>
              <SelectItem value="INCOME">💰 Income</SelectItem>
            </SelectContent>
          </Select>
          {errors.type && <p className="text-xs text-destructive">{errors.type.message}</p>}
        </div>
      </div>

      {/* Date */}
      <div className="space-y-1.5">
        <Label htmlFor="date" className="text-sm text-muted-foreground">Date *</Label>
        <Input
          id="date"
          type="date"
          className="bg-muted/50 border-border"
          {...register('date')}
        />
        {errors.date && <p className="text-xs text-destructive">{errors.date.message}</p>}
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label className="text-sm text-muted-foreground">Category *</Label>
        <Select value={category} onValueChange={(v) => setValue('category', v)}>
          <SelectTrigger className="bg-muted/50 border-border">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
      </div>

      {/* Payment Method */}
      <div className="space-y-1.5">
        <Label className="text-sm text-muted-foreground">Payment Method *</Label>
        <Select value={paymentMethod} onValueChange={(v) => setValue('paymentMethod', v as TransactionFormData['paymentMethod'])}>
          <SelectTrigger className="bg-muted/50 border-border">
            <SelectValue placeholder="Select method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="UPI">📱 UPI</SelectItem>
            <SelectItem value="CASH">💵 Cash</SelectItem>
            <SelectItem value="DEBIT_CARD">💳 Debit Card</SelectItem>
            <SelectItem value="CREDIT_CARD">💳 Credit Card</SelectItem>
            <SelectItem value="NET_BANKING">🏦 Net Banking</SelectItem>
            <SelectItem value="BANK_TRANSFER">🔁 Bank Transfer</SelectItem>
            <SelectItem value="DIGITAL_WALLET">📲 Digital Wallet</SelectItem>
          </SelectContent>
        </Select>
        {errors.paymentMethod && <p className="text-xs text-destructive">{errors.paymentMethod.message}</p>}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button type="submit" className="flex-1" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : initial ? 'Update Transaction' : 'Add Transaction'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  )
}
