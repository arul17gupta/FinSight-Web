import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { showAlert } from '@/redux/features/alert.slice'
import { useAppDispatch } from '@/redux/hooks'
import type { ApiError } from '@/utils/api/api.utils'
import {
  useCreateTransaction,
  useUpdateTransaction,
} from '@/utils/api/mutations/transactionMutations'
import { TransactionForm } from './transaction-form'

interface TransactionFormDialogProps {
  open: boolean
  /** The transaction being edited, or null when adding a new one. */
  editing: Transactions.Transaction | null
  onClose: () => void
}

export const TransactionFormDialog = ({ open, editing, onClose }: TransactionFormDialogProps) => {
  const dispatch = useAppDispatch()
  const createTransaction = useCreateTransaction()
  const updateTransaction = useUpdateTransaction()
  const isSubmitting = createTransaction.isPending || updateTransaction.isPending

  const handleSuccess = () => {
    dispatch(
      showAlert({
        variant: 'success',
        title: editing ? 'Transaction updated' : 'Transaction added',
      }),
    )
    onClose()
  }

  const handleError = (error: ApiError) =>
    dispatch(
      showAlert({
        variant: 'error',
        title: "Couldn't save the transaction",
        description: error.message,
      }),
    )

  const handleSubmit = (payload: Transactions.Payload) => {
    if (editing) {
      updateTransaction.mutate(
        { id: editing.id, payload },
        { onSuccess: handleSuccess, onError: handleError },
      )
    } else {
      createTransaction.mutate(payload, { onSuccess: handleSuccess, onError: handleError })
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="border-border bg-card sm:max-w-md" data-testid="transaction-dialog">
        <DialogHeader>
          <DialogTitle className="text-gradient">
            {editing ? 'Edit transaction' : 'New transaction'}
          </DialogTitle>
          <DialogDescription>
            {editing ? 'Change the details and save.' : 'Record money coming in or going out.'}
          </DialogDescription>
        </DialogHeader>
        <TransactionForm
          key={editing?.id ?? 'new'}
          initial={editing ?? undefined}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  )
}
