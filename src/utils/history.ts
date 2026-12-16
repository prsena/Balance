import type { BudgetRecords } from '../types/budget'
import { resolveMonthlyBudget } from './budget'
import { toCents } from './currency'

/**
 * Generates monthly financial records for a selected year
 *
 * @param budgets - All monthly budget records
 * @param year - Year to review
 * @returns Monthly financial summaries
 */
export function getYearlyHistory(
  budgets: BudgetRecords,
  year: number
) {
  return Array.from({ length: 12 }, (_, index) => {
    const month = `${year}-${String(index + 1).padStart(2, '0')}`

    const budget = budgets[month]

    // check for actual entries instead of just an existing month
    const hasRecord =
      budget !== undefined &&
      (
        budget.startingFunds !== null ||
        budget.income.some(
          (item) => item.description.trim() !== '' || toCents(item.amount) !== 0
        ) ||
        budget.expenses.some(
          (item) => item.description.trim() !== '' || toCents(item.amount) !== 0
        )
      )

    return {
      month,
      hasRecord,
      ...resolveMonthlyBudget(budgets, month),
    }
  })
}

/**
 * Calculates total received income and actual spending for a year
 *
 * @param budgets - All monthly budget records
 * @param year - Year to calculate
 * @returns Annual financial summary in dollars
 */
export function calculateYearlySummary(
  budgets: BudgetRecords,
  year: number
) {
  const history = getYearlyHistory(budgets, year)

  const totalIncome = history.reduce(
    (sum, month) => sum + toCents(month.receivedIncome),
    0
  )

  const totalSpent = history.reduce(
    (sum, month) => sum + toCents(month.totalSpent),
    0
  )

  return {
    totalIncome: totalIncome / 100,
    totalSpent: totalSpent / 100,
    netCashFlow: (totalIncome - totalSpent) / 100,
  }
}