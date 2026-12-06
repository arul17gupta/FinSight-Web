import { Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  resetFilters,
  setCategoryFilter,
  setSearch,
  setTypeFilter,
} from '@/redux/features/transaction-filters.slice'
import { useAppDispatch } from '@/redux/hooks'
import { TRANSACTION_TYPE_LABELS, TRANSACTION_TYPES } from '@/utils/constants/finance'

interface TransactionFiltersProps {
  filters: Transactions.Filters
  categories: string[]
  isFiltered: boolean
}

export const TransactionFilters = ({
  filters,
  categories,
  isFiltered,
}: TransactionFiltersProps) => {
  const dispatch = useAppDispatch()

  return (
    <div className="flex flex-wrap items-center gap-3" data-testid="transaction-filters">
      <div className="relative min-w-48 flex-1">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search transactions"
          placeholder="Search description or category…"
          value={filters.search}
          onChange={(event) => dispatch(setSearch(event.target.value))}
          className="border-border bg-card pl-9"
          data-testid="transaction-filters-search-input"
        />
      </div>

      <Select
        value={filters.type}
        onValueChange={(value) => dispatch(setTypeFilter(value as Transactions.Filters['type']))}
      >
        <SelectTrigger
          aria-label="Filter by type"
          className="w-36 border-border bg-card"
          data-testid="transaction-filters-type-select"
        >
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All types</SelectItem>
          {TRANSACTION_TYPES.map((type) => (
            <SelectItem key={type} value={type}>
              {TRANSACTION_TYPE_LABELS[type]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.category}
        onValueChange={(value) => dispatch(setCategoryFilter(value))}
      >
        <SelectTrigger
          aria-label="Filter by category"
          className="w-40 border-border bg-card"
          data-testid="transaction-filters-category-select"
        >
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All categories</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {isFiltered && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => dispatch(resetFilters())}
          className="gap-1 text-muted-foreground"
          data-testid="transaction-filters-clear-btn"
        >
          <X className="h-3.5 w-3.5" /> Clear
        </Button>
      )}
    </div>
  )
}
