import { useState } from 'react'
import { Calendar, CreditCard, Pencil, Tag, Trash2, TrendingDown, TrendingUp } from 'lucide-react'
import { EmptyState } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { paymentMethodLabel } from '@/utils/constants/finance'
import { formatDate } from '@/utils/helpers/format-date'
import { formatINR } from '@/utils/helpers/format-inr'
import { CATEGORY_BADGE_CLASSES, DEFAULT_BADGE_CLASS, PAGE_SIZE } from './constants'

interface TransactionListProps {
  transactions: Transactions.Transaction[]
  readOnly: boolean
  isFiltered: boolean
  onEdit: (transaction: Transactions.Transaction) => void
  onDelete: (transaction: Transactions.Transaction) => void
}

interface TransactionRowProps {
  transaction: Transactions.Transaction
  readOnly: boolean
  onEdit: (transaction: Transactions.Transaction) => void
  onDelete: (transaction: Transactions.Transaction) => void
}

const TransactionRow = ({ transaction: tx, readOnly, onEdit, onDelete }: TransactionRowProps) => {
  const isIncome = tx.type === 'INCOME'
  const TypeIcon = isIncome ? TrendingUp : TrendingDown

  return (
    <li
      className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
      data-testid="transaction-list-row"
    >
      <div
        className={cn(
          'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl',
          isIncome ? 'bg-income/10 text-income' : 'bg-expense/10 text-expense',
        )}
      >
        <TypeIcon className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{tx.description}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-2">
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-xs font-medium',
              CATEGORY_BADGE_CLASSES[tx.category] ?? DEFAULT_BADGE_CLASS,
            )}
          >
            {tx.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {formatDate(tx.date)}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Tag className="h-3 w-3" />
            {paymentMethodLabel(tx.paymentMethod)}
          </span>
        </div>
      </div>

      <p
        className={cn(
          'flex-shrink-0 text-right text-sm font-bold',
          isIncome ? 'text-income' : 'text-expense',
        )}
        data-testid="transaction-list-amount"
      >
        {isIncome ? '+' : '-'}
        {formatINR(tx.amount)}
      </p>

      {!readOnly && (
        <div className="flex flex-shrink-0 items-center gap-1 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 sm:opacity-0">
          <Button
            size="icon"
            variant="ghost"
            aria-label={`Edit ${tx.description}`}
            onClick={() => onEdit(tx)}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            data-testid="transaction-list-edit-btn"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label={`Delete ${tx.description}`}
            onClick={() => onDelete(tx)}
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
            data-testid="transaction-list-delete-btn"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </li>
  )
}

/** Renders the first PAGE_SIZE rows and grows on demand. Remount it (key) to reset the count. */
export const TransactionList = ({
  transactions,
  readOnly,
  isFiltered,
  onEdit,
  onDelete,
}: TransactionListProps) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={CreditCard}
        title={isFiltered ? 'No transactions match these filters.' : 'No transactions yet.'}
        description={
          isFiltered
            ? 'Try a different search or clear the filters.'
            : readOnly
              ? 'The demo data reloads every night.'
              : 'Click "Add transaction" to record your first one.'
        }
        testId="transaction-list-empty"
      />
    )
  }

  const remaining = transactions.length - visibleCount

  return (
    <>
      <ul className="divide-y divide-border" data-testid="transaction-list">
        {transactions.slice(0, visibleCount).map((tx) => (
          <TransactionRow
            key={tx.id}
            transaction={tx}
            readOnly={readOnly}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
      {remaining > 0 && (
        <div className="border-t border-border p-3 text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            data-testid="transaction-list-show-more-btn"
          >
            Show {Math.min(remaining, PAGE_SIZE)} more ({remaining} left)
          </Button>
        </div>
      )}
    </>
  )
}
