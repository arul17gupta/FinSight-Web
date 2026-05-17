import api from '../../lib/api'

export interface AnalyticsData {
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

export interface MonthlyAnalytics {
  month: string
  totalIncome: number
  totalExpense: number
  netBalance: number
  categoryBreakdown: Record<string, number>
  transactionCount: number
  analysisDate: string
}

export interface InsightsData {
  financialHealthScore: number
  healthStatus: string
  topSpendingCategory: string
  topCategoryAmount: number
  savingsRate: number
  averageMonthlyExpense: number
  averageMonthlyIncome: number
  spendingTips: string[]
}

export const getOverallAnalytics = async (): Promise<AnalyticsData> => {
  const response = await api.get<AnalyticsData>('/analytics')
  return response.data
}

export const getMonthlyAnalytics = async (months: number = 6): Promise<MonthlyAnalytics[]> => {
  const response = await api.get<MonthlyAnalytics[]>(`/analytics/monthly?months=${months}`)
  return response.data
}

export const getCategoryAnalytics = async (category: string): Promise<AnalyticsData> => {
  const response = await api.get<AnalyticsData>(`/analytics/category/${category}`)
  return response.data
}

export const getInsights = async (): Promise<InsightsData> => {
  const response = await api.get<InsightsData>('/analytics/insights')
  return response.data
}

