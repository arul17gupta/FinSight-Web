import React from 'react'
import { Trash2, Pencil, TrendingUp, TrendingDown, Calendar, Tag, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Transaction } from './TransactionService'

interface TransactionListProps {
  transactions: Transaction[]
  onEdit: (tx: Transaction) => void
  onDelete: (id: string) => void
  readOnly?: boolean
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

const METHOD_LABELS: Record<string, string> = {
  CASH: 'Cash', CREDIT_CARD: 'Credit Card', DEBIT_CARD: 'Debit Card',
  BANK_TRANSFER: 'Bank Transfer', DIGITAL_WALLET: 'Digital Wallet',
  UPI: 'UPI', NET_BANKING: 'Net Banking',
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: 'bg-orange-500/15 text-orange-400',
  Transport: 'bg-blue-500/15 text-blue-400',
  Shopping: 'bg-purple-500/15 text-purple-400',
  Entertainment: 'bg-pink-500/15 text-pink-400',
  Utilities: 'bg-yellow-500/15 text-yellow-400',
  Housing: 'bg-indigo-500/15 text-indigo-400',
  Healthcare: 'bg-green-500/15 text-green-400',
  Education: 'bg-cyan-500/15 text-cyan-400',
  Income: 'bg-emerald-500/15 text-emerald-400',
  Others: 'bg-gray-500/15 text-gray-400',
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onEdit, onDelete, readOnly = false }) => {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: 'oklch(0.65 0.22 280 / 10%)', border: '1px solid oklch(0.65 0.22 280 / 20%)' }}
        >
          <CreditCard className="h-7 w-7" style={{ color: 'oklch(0.65 0.22 280)' }} />
        </div>
        <p className="text-muted-foreground text-sm">No transactions yet.</p>
        <p className="text-muted-foreground text-xs mt-1">Click "Add Transaction" to get started.</p>
      </div>
    )
  }

  return (
    <div className="divide-y divide-border">
      {transactions.map((tx) => {
        const isIncome = tx.type === 'INCOME'
        const catColor = CATEGORY_COLORS[tx.category] ?? 'bg-gray-500/15 text-gray-400'
        return (
          <div
            key={tx.id}
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors group"
          >
            {/* Type icon */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: isIncome
                  ? 'oklch(0.72 0.19 165 / 12%)'
                  : 'oklch(0.65 0.22 25 / 12%)',
              }}
            >
              {isIncome
                ? <TrendingUp className="h-4 w-4" style={{ color: 'oklch(0.72 0.19 165)' }} />
                : <TrendingDown className="h-4 w-4" style={{ color: 'oklch(0.75 0.22 25)' }} />
              }
            </div>

            {/* Description + meta */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{tx.description}</p>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${catColor}`}>
                  {tx.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Tag className="h-3 w-3" />
                  {METHOD_LABELS[tx.paymentMethod] ?? tx.paymentMethod}
                </span>
              </div>
            </div>

            {/* Amount */}
            <div className="text-right flex-shrink-0">
              <p
                className="text-sm font-bold"
                style={{
                  color: isIncome ? 'oklch(0.72 0.19 165)' : 'oklch(0.75 0.22 25)',
                }}
              >
                {isIncome ? '+' : '-'}{formatINR(tx.amount)}
              </p>
            </div>

            {/* Actions (visible on hover) */}
            {!readOnly && <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <Button
                id={`edit-tx-${tx.id}`}
                size="icon"
                variant="ghost"
                onClick={() => onEdit(tx)}
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                id={`delete-tx-${tx.id}`}
                size="icon"
                variant="ghost"
                onClick={() => tx.id && onDelete(tx.id)}
                className="h-7 w-7 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>}
          </div>
        )
      })}
    </div>
  )
}
