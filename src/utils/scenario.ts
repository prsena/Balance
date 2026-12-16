import type { BudgetRecords } from '../types/budget'
import type { Scenario, ScenarioResult } from '../types/scenario'
import { resolveMonthlyBudget } from './budget'
import { toCents } from './currency'

/**
 * Moves a month identifier forward or backward
 *
 * @param month - Month identifier
 * @param offset - Number of months to move
 * @returns Updated month identifier
 */
export function shiftMonth(month: string, offset: number): string {
  const [year, monthNumber] = month.split('-').map(Number)

  const date = new Date(year, monthNumber - 1 + offset, 1)

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, '0')}`
}

/**
 * Generates a chronological list of months
 *
 * @param startMonth - First month in the range
 * @param endMonth - Last month in the range
 * @returns Month identifiers within the selected range
 */
export function getMonthRange(
  startMonth: string,
  endMonth: string
): string[] {
  const months: string[] = []
  let currentMonth = startMonth

  // limit scenarios to five years
  while (currentMonth <= endMonth && months.length < 60) {
    months.push(currentMonth)
    currentMonth = shiftMonth(currentMonth, 1)
  }

  return months
}

/**
 * Creates a scenario covering five months
 *
 * @param startMonth - First month of the scenario
 * @returns A new scenario with no adjustments
 */
export function createScenario(startMonth: string): Scenario {
  return {
    startMonth,
    endMonth: shiftMonth(startMonth, 4),
    adjustments: {},
  }
}

/**
 * Calculates hypothetical balances without modifying actual budgets
 *
 * @param budgets - Actual monthly financial records
 * @param scenario - Hypothetical financial adjustments
 * @returns Calculated scenario results for each month
 */
export function calculateScenario(
  budgets: BudgetRecords,
  scenario: Scenario
): ScenarioResult[] {
  const months = getMonthRange(
    scenario.startMonth,
    scenario.endMonth
  )

  let accumulatedDifference = 0

  return months.map((month) => {
    const budget = budgets[month]

    // manual opening balances reset previous adjustments
    if (
      budget?.startingFunds !== null &&
      budget?.startingFunds !== undefined
    ) {
      accumulatedDifference = 0
    }

    const originalBalance =
      resolveMonthlyBudget(budgets, month).projectedBalance

    const adjustment = scenario.adjustments[month]

    const extraIncome = toCents(adjustment?.income ?? 0)
    const extraExpenses = toCents(adjustment?.expenses ?? 0)

    // carry hypothetical changes into subsequent months
    accumulatedDifference += extraIncome - extraExpenses

    const projectedBalance =
      (toCents(originalBalance) + accumulatedDifference) / 100

    return {
      month,
      originalBalance,
      projectedBalance,
      difference: accumulatedDifference / 100,
    }
  })
}