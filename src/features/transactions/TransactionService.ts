import api from '../../lib/api'

export interface Transaction {
  id?: string
  description: string
  amount: number
  date: string
  category: string
  type: 'INCOME' | 'EXPENSE'
  paymentMethod: 'CASH' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'BANK_TRANSFER' | 'DIGITAL_WALLET' | 'UPI' | 'NET_BANKING'
}

export const getAllTransactions = async (): Promise<Transaction[]> => {
  const res = await api.get<Transaction[]>('/transactions')
  return res.data
}

export const addTransaction = async (data: Omit<Transaction, 'id'>): Promise<Transaction> => {
  const res = await api.post<Transaction>('/transactions', data)
  return res.data
}

export const updateTransaction = async (id: string, data: Omit<Transaction, 'id'>): Promise<Transaction> => {
  const res = await api.put<Transaction>(`/transactions/${id}`, data)
  return res.data
}

export const deleteTransaction = async (id: string): Promise<void> => {
  await api.delete(`/transactions/${id}`)
}

export const getTransactionsByCategory = async (category: string): Promise<Transaction[]> => {
  const res = await api.get<Transaction[]>(`/transactions/category/${category}`)
  return res.data
}
