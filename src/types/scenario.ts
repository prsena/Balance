/**
 * Represents hypothetical income and expense adjustments
 */
export interface ScenarioAdjustment {
  income: string
  expenses: string
}

/**
 * Represents a financial scenario across multiple months
 */
export interface Scenario {
  startMonth: string
  endMonth: string
  adjustments: Record<string, ScenarioAdjustment>
}

/**
 * Represents the calculated results for a scenario month
 */
export interface ScenarioResult {
  month: string
  originalBalance: number
  projectedBalance: number
  difference: number
}