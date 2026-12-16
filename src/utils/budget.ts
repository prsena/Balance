import type { BudgetRecords, MonthlyBudget } from '../types/budget'
import { toCents } from './currency'

/**
 * Creates an empty monthly budget
 *
 * @returns A new budget with no transactions
 */
export function createEmptyBudget(): MonthlyBudget {
  return {
    startingFunds: null,
    income: [],
    expenses: [],
  }
}

/**
 * Calculates the actual and projected balances for a month
 *
 * @param budget - Monthly financial records
 * @param openingFunds - Resolved starting balance in dollars
 * @returns Calculated financial summary in dollars
 */
export function calculateBudget(
  budget: MonthlyBudget,
  openingFunds = budget.startingFunds ?? 0
) {
  const startingFunds = toCents(openingFunds)

  // separate received income from expected income
  const receivedIncome = budget.income
    .filter((item) => item.completed)
    .reduce((sum, item) => sum + toCents(item.amount), 0)

  const expectedIncome = budget.income
    .filter((item) => !item.completed)
    .reduce((sum, item) => sum + toCents(item.amount), 0)

  // separate paid expenses from upcoming expenses
  const totalSpent = budget.expenses
    .filter((item) => item.completed)
    .reduce((sum, item) => sum + toCents(item.amount), 0)

  const upcomingExpenses = budget.expenses
    .filter((item) => !item.completed)
    .reduce((sum, item) => sum + toCents(item.amount), 0)

  const currentBalance =
    startingFunds + receivedIncome - totalSpent

  const projectedBalance =
    currentBalance + expectedIncome - upcomingExpenses

  // convert cents back into dollars for display
  return {
    currentBalance: currentBalance / 100,
    totalSpent: totalSpent / 100,
    upcomingExpenses: upcomingExpenses / 100,
    projectedBalance: projectedBalance / 100,
    receivedIncome: receivedIncome / 100,
    expectedIncome: expectedIncome / 100,
  }
}

/**
 * Resolves a monthly budget using previous closing balances
 *
 * @param budgets - All monthly financial records
 * @param selectedMonth - Month to calculate
 * @returns Resolved starting funds and financial summary
 */
export function resolveMonthlyBudget(
  budgets: BudgetRecords,
  selectedMonth: string
) {
  // process recorded months in chronological order
  const months = [
    ...new Set([
      ...Object.keys(budgets).filter((month) => month <= selectedMonth),
      selectedMonth,
    ]),
  ].sort()

  let previousBalance = 0
  let previousProjected = false

  let openingFunds = 0
  let isProjectedOpening = false

  let summary = calculateBudget(createEmptyBudget())

  for (const month of months) {
    const budget = budgets[month] ?? createEmptyBudget()

    // manually entered funds take priority over carry-over
    openingFunds = budget.startingFunds ?? previousBalance

    isProjectedOpening =
      budget.startingFunds === null && previousProjected

    summary = calculateBudget(budget, openingFunds)

    // carry the projected closing balance into the next month
    previousBalance = summary.projectedBalance

    previousProjected =
      isProjectedOpening ||
      summary.expectedIncome !== 0 ||
      summary.upcomingExpenses !== 0
  }

  return {
    ...summary,
    openingFunds,
    isProjectedOpening,
  }
}