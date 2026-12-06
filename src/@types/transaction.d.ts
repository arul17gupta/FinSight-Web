/** Shapes of the /api/transactions resource, shared by the whole app without imports. */
declare namespace Transactions {
  type Type = 'INCOME' | 'EXPENSE'

  type PaymentMethod =
    | 'CASH'
    | 'CREDIT_CARD'
    | 'DEBIT_CARD'
    | 'BANK_TRANSFER'
    | 'DIGITAL_WALLET'
    | 'UPI'
    | 'NET_BANKING'

  interface Transaction {
    id: string
    description: string
    amount: number
    /** ISO date, yyyy-mm-dd */
    date: string
    category: string
    type: Type
    paymentMethod: PaymentMethod
  }

  /** Body for create and update requests */
  type Payload = Omit<Transaction, 'id'>

  interface Filters {
    search: string
    type: Type | 'ALL'
    category: string
  }
}
