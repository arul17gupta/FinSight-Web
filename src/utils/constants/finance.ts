/** Categories the server and the demo data use. "Income" is only for money coming in. */
export const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Utilities',
  'Housing',
  'Healthcare',
  'Education',
  'Income',
  'Others',
] as const

export const TRANSACTION_TYPES = [
  'EXPENSE',
  'INCOME',
] as const satisfies readonly Transactions.Type[]

export const TRANSACTION_TYPE_LABELS: Record<Transactions.Type, string> = {
  INCOME: 'Income',
  EXPENSE: 'Expense',
}

export const PAYMENT_METHODS = [
  'UPI',
  'CASH',
  'DEBIT_CARD',
  'CREDIT_CARD',
  'NET_BANKING',
  'BANK_TRANSFER',
  'DIGITAL_WALLET',
] as const satisfies readonly Transactions.PaymentMethod[]

export const PAYMENT_METHOD_LABELS: Record<Transactions.PaymentMethod, string> = {
  UPI: 'UPI',
  CASH: 'Cash',
  DEBIT_CARD: 'Debit Card',
  CREDIT_CARD: 'Credit Card',
  NET_BANKING: 'Net Banking',
  BANK_TRANSFER: 'Bank Transfer',
  DIGITAL_WALLET: 'Digital Wallet',
}

export const paymentMethodLabel = (method: string) =>
  PAYMENT_METHOD_LABELS[method as Transactions.PaymentMethod] ?? method.replace(/_/g, ' ')
