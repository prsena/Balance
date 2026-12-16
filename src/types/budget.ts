/**
 * Represents an income or expense entry
 */
export interface Transaction {
  id: string
  description: string
  amount: string
  completed: boolean
}

/**
 * Identifies the type of transaction being managed
 */
export type TransactionType = 'income' | 'expense'

/**
 * Represents the financial records for a single month
 */
export interface MonthlyBudget {
  startingFunds: number | null
  income: Transaction[]
  expenses: Transaction[]
}

/**
 * Stores monthly budgets using month identifiers as keys
 */
export type BudgetRecords = Record<string, MonthlyBudget>

/**
 * Represents the data saved between browser sessions
 */
export interface BudgetData {
  selectedMonth: string
  budgets: BudgetRecords
}