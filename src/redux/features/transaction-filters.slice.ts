import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export const initialTransactionFilters: Transactions.Filters = {
  search: '',
  type: 'ALL',
  category: 'ALL',
}

// Kept in Redux so the filters survive a trip to another page and back.
const transactionFiltersSlice = createSlice({
  name: 'transactionFilters',
  initialState: initialTransactionFilters,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    setTypeFilter(state, action: PayloadAction<Transactions.Filters['type']>) {
      state.type = action.payload
    },
    setCategoryFilter(state, action: PayloadAction<string>) {
      state.category = action.payload
    },
    resetFilters: () => initialTransactionFilters,
  },
})

export const { setSearch, setTypeFilter, setCategoryFilter, resetFilters } =
  transactionFiltersSlice.actions
export default transactionFiltersSlice.reducer
