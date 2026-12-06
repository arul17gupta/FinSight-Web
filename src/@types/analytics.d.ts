/** Shapes of the /api/analytics endpoints. */
declare namespace Analytics {
  interface Overview {
    totalIncome: number
    totalExpense: number
    netBalance: number
    monthlySpending: number
    monthlyIncome: number
    categoryBreakdown: Record<string, number>
    transactionCountByCategory: Record<string, number>
    monthlyTrends: Record<string, number>
    paymentMethodBreakdown: Record<string, number>
    analysisDate: string
    totalTransactions: number
  }

  interface Monthly {
    month: string
    totalIncome: number
    totalExpense: number
    netBalance: number
    categoryBreakdown: Record<string, number>
    transactionCount: number
    analysisDate: string
  }

  interface Insights {
    financialHealthScore: number
    healthStatus: string
    topSpendingCategory: string
    topCategoryAmount: number
    savingsRate: number
    averageMonthlyExpense: number
    averageMonthlyIncome: number
    spendingTips: string[]
  }
}
