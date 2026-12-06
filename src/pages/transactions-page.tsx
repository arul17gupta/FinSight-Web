import { useState } from 'react'
import { Filter, Plus, RefreshCw } from 'lucide-react'
import { ConfirmDialog, ErrorState, PageHeader } from '@/components/shared'
import {
  TransactionFilters,
  TransactionFormDialog,
  TransactionList,
  TransactionSummary,
  useFilteredTransactions,
} from '@/components/transactions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useReadOnly } from '@/hooks/use-read-only'
import { cn } from '@/lib/utils'
import { showAlert } from '@/redux/features/alert.slice'
import { useAppDispatch } from '@/redux/hooks'
import { useDeleteTransaction } from '@/utils/api/mutations/transactionMutations'
import { useTransactionsQuery } from '@/utils/api/queries/transactionQueries'

const TransactionsPage = () => {
  const dispatch = useAppDispatch()
  const readOnly = useReadOnly()
  const transactions = useTransactionsQuery()
  const { filters, filtered, totals, categories, isFiltered } = useFilteredTransactions(
    transactions.data,
  )
  const deleteTransaction = useDeleteTransaction()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Transactions.Transaction | null>(null)
  const [deleting, setDeleting] = useState<Transactions.Transaction | null>(null)

  const openNew = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const openEdit = (transaction: Transactions.Transaction) => {
    setEditing(transaction)
    setFormOpen(true)
  }

  const confirmDelete = () => {
    if (!deleting) return
    deleteTransaction.mutate(deleting.id, {
      onSuccess: () => dispatch(showAlert({ variant: 'success', title: 'Transaction deleted' })),
      onError: (error) =>
        dispatch(
          showAlert({
            variant: 'error',
            title: "Couldn't delete the transaction",
            description: error.message,
          }),
        ),
      onSettled: () => setDeleting(null),
    })
  }

  const count = transactions.data
    ? `${filtered.length} of ${transactions.data.length} transactions`
    : 'Loading…'

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <PageHeader
        title="Transactions"
        description={count}
        testId="transactions-header"
        actions={
          <>
            <Button
              size="icon"
              variant="outline"
              aria-label="Refresh"
              title="Refresh"
              onClick={() => transactions.refetch()}
              className="border-border"
              data-testid="transactions-refresh-btn"
            >
              <RefreshCw className={cn('h-4 w-4', transactions.isFetching && 'animate-spin')} />
            </Button>
            {!readOnly && (
              <Button onClick={openNew} className="gap-2" data-testid="transactions-add-btn">
                <Plus className="h-4 w-4" /> Add transaction
              </Button>
            )}
          </>
        }
      />

      <TransactionSummary totals={totals} isFiltered={isFiltered} />

      <TransactionFilters filters={filters} categories={categories} isFiltered={isFiltered} />

      {transactions.isError && (
        <ErrorState
          title="Couldn't load transactions"
          message={transactions.error.message}
          onRetry={() => transactions.refetch()}
          testId="transactions-error"
        />
      )}

      <Card className="glass overflow-hidden">
        <CardHeader className="border-b border-border px-5 py-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">
              {isFiltered ? 'Filtered results' : 'All transactions'}
            </CardTitle>
            {isFiltered && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Filter className="h-3 w-3" /> Filters on
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {transactions.isPending ? (
            <div className="space-y-3 p-5" data-testid="transactions-loading">
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="h-12" />
              ))}
            </div>
          ) : (
            <TransactionList
              key={JSON.stringify(filters)} // back to the first page when the filters change
              transactions={filtered}
              readOnly={readOnly}
              isFiltered={isFiltered}
              onEdit={openEdit}
              onDelete={setDeleting}
            />
          )}
        </CardContent>
      </Card>

      <TransactionFormDialog open={formOpen} editing={editing} onClose={() => setFormOpen(false)} />

      <ConfirmDialog
        open={deleting !== null}
        title="Delete this transaction?"
        description={deleting ? `"${deleting.description}" will be removed for good.` : undefined}
        confirmLabel="Delete"
        isPending={deleteTransaction.isPending}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
        testId="transactions-delete-dialog"
      />
    </div>
  )
}

export default TransactionsPage
