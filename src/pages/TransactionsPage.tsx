import React, { useState, useEffect, useMemo } from 'react'
import { Plus, Search, RefreshCw, AlertCircle, Filter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { TransactionForm } from '../features/transactions/TransactionForm'
import { TransactionList } from '../features/transactions/TransactionList'
import { useAppConfig } from '@/lib/useAppConfig'
import {
  getAllTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  type Transaction,
} from '../features/transactions/TransactionService'

const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export const TransactionsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { readOnly } = useAppConfig()

  // Modal state
  const [showForm, setShowForm] = useState(false)
  const [editTarget, setEditTarget] = useState<Transaction | null>(null)

  // Filters
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('ALL')
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL')

  const fetchAll = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getAllTransactions()
      // Sort newest first
      setTransactions(data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
    } catch {
      setError('Could not load transactions. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  // Unique categories for filter
  const categories = useMemo(() => {
    const set = new Set(transactions.map(t => t.category).filter(Boolean))
    return Array.from(set).sort()
  }, [transactions])

  // Filtered list
  const filtered = useMemo(() => {
    return transactions.filter(tx => {
      const matchSearch = !search ||
        tx.description.toLowerCase().includes(search.toLowerCase()) ||
        tx.category.toLowerCase().includes(search.toLowerCase())
      const matchType = typeFilter === 'ALL' || tx.type === typeFilter
      const matchCat = categoryFilter === 'ALL' || tx.category === categoryFilter
      return matchSearch && matchType && matchCat
    })
  }, [transactions, search, typeFilter, categoryFilter])

  // Summaries of filtered
  const totalIncome = useMemo(() =>
    filtered.filter(t => t.type === 'INCOME').reduce((s, t) => s + t.amount, 0), [filtered])
  const totalExpense = useMemo(() =>
    filtered.filter(t => t.type === 'EXPENSE').reduce((s, t) => s + t.amount, 0), [filtered])

  const handleAdd = async (data: Omit<Transaction, 'id'>) => {
    await addTransaction(data)
    setShowForm(false)
    fetchAll()
  }

  const handleEdit = (tx: Transaction) => {
    setEditTarget(tx)
    setShowForm(true)
  }

  const handleUpdate = async (data: Omit<Transaction, 'id'>) => {
    if (!editTarget?.id) return
    await updateTransaction(editTarget.id, data)
    setShowForm(false)
    setEditTarget(null)
    fetchAll()
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this transaction?')) return
    await deleteTransaction(id)
    fetchAll()
  }

  const closeForm = () => { setShowForm(false); setEditTarget(null) }
  const clearFilters = () => { setSearch(''); setTypeFilter('ALL'); setCategoryFilter('ALL') }
  const hasFilters = search || typeFilter !== 'ALL' || categoryFilter !== 'ALL'

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gradient">Transactions</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {loading ? 'Loading…' : `${filtered.length} of ${transactions.length} transactions`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            id="refresh-transactions"
            size="icon"
            variant="outline"
            onClick={fetchAll}
            className="border-border"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
          {!readOnly && <Button
            id="add-transaction-btn"
            onClick={() => { setEditTarget(null); setShowForm(true) }}
            className="gap-2"
            style={{ background: 'oklch(0.65 0.22 280)', color: 'white' }}
          >
            <Plus className="h-4 w-4" />
            Add Transaction
          </Button>}
        </div>
      </div>

      {/* Quick summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: 'Showing Income',
            value: formatINR(totalIncome),
            color: 'oklch(0.72 0.19 165)',
            bg: 'oklch(0.72 0.19 165 / 10%)',
          },
          {
            label: 'Showing Expense',
            value: formatINR(totalExpense),
            color: 'oklch(0.75 0.22 25)',
            bg: 'oklch(0.65 0.22 25 / 10%)',
          },
          {
            label: 'Net (Filtered)',
            value: formatINR(totalIncome - totalExpense),
            color: totalIncome - totalExpense >= 0 ? 'oklch(0.72 0.19 165)' : 'oklch(0.75 0.22 25)',
            bg: 'oklch(0.65 0.22 280 / 10%)',
          },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl p-4 stat-card"
            style={{ background: s.bg, border: `1px solid ${s.color}25` }}
          >
            <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
            <p className="text-lg font-bold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="tx-search"
            placeholder="Search description or category…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger id="type-filter" className="w-36 bg-card border-border">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Types</SelectItem>
            <SelectItem value="INCOME">Income</SelectItem>
            <SelectItem value="EXPENSE">Expense</SelectItem>
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger id="category-filter" className="w-40 bg-card border-border">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Categories</SelectItem>
            {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            id="clear-filters"
            size="sm"
            variant="ghost"
            onClick={clearFilters}
            className="gap-1 text-muted-foreground"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </Button>
        )}
      </div>

      {/* Error state */}
      {error && (
        <Card className="border-destructive/30" style={{ background: 'oklch(0.65 0.22 25 / 8%)' }}>
          <CardContent className="flex items-center gap-3 py-4">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-destructive font-medium">Failed to load</p>
              <p className="text-xs text-muted-foreground">{error}</p>
            </div>
            <Button size="sm" variant="outline" onClick={fetchAll}>Retry</Button>
          </CardContent>
        </Card>
      )}

      {/* Transaction list */}
      <Card className="glass overflow-hidden">
        <CardHeader className="px-5 py-4 border-b border-border">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">
              {hasFilters ? 'Filtered Results' : 'All Transactions'}
            </CardTitle>
            {hasFilters && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Filter className="h-3 w-3" /> Filters active
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <RefreshCw className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <TransactionList
              transactions={filtered}
              onEdit={handleEdit}
              onDelete={handleDelete}
              readOnly={readOnly}
            />
          )}
        </CardContent>
      </Card>

      {/* Add / Edit Dialog */}
      <Dialog open={showForm} onOpenChange={(open) => { if (!open) closeForm() }}>
        <DialogContent
          className="sm:max-w-md"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <DialogHeader>
            <DialogTitle className="text-gradient">
              {editTarget ? 'Edit Transaction' : 'New Transaction'}
            </DialogTitle>
          </DialogHeader>
          <TransactionForm
            initial={editTarget ?? undefined}
            onSubmit={editTarget ? handleUpdate : handleAdd}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
