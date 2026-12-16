import { describe, expect, it } from 'vitest'
import type { BudgetRecords } from '../../types/budget'

import {
  calculateScenario,
  createScenario,
  getMonthRange,
  shiftMonth,
} from '../scenario'

describe('scenario month navigation', () => {
  it('handles transitions between years', () => {
    expect(shiftMonth('2027-12', 1)).toBe('2028-01')
    expect(shiftMonth('2027-01', -1)).toBe('2026-12')
  })

  it('generates an inclusive month range', () => {
    expect(getMonthRange('2027-01', '2027-03')).toEqual([
      '2027-01',
      '2027-02',
      '2027-03',
    ])
  })

  it('creates a five-month scenario by default', () => {
    const scenario = createScenario('2027-01')

    expect(scenario.endMonth).toBe('2027-05')
  })

  it('limits month ranges to sixty months', () => {
    const months = getMonthRange('2027-01', '2040-01')

    expect(months.length).toBe(60)
  })
})

describe('calculateScenario', () => {
  const budgets: BudgetRecords = {
    '2027-01': {
      startingFunds: 2000,
      income: [],
      expenses: [],
    },
  }

  it('matches the original forecast without adjustments', () => {
    const results = calculateScenario(
      budgets,
      createScenario('2027-01')
    )

    expect(results[0].projectedBalance).toBe(2000)
    expect(results[0].difference).toBe(0)
  })

  it('carries hypothetical adjustments into subsequent months', () => {
    const scenario = createScenario('2027-01')

    scenario.adjustments = {
      '2027-01': {
        income: '300',
        expenses: '',
      },
      '2027-02': {
        income: '',
        expenses: '100',
      },
    }

    const results = calculateScenario(budgets, scenario)

    expect(results[0].projectedBalance).toBe(2300)
    expect(results[1].projectedBalance).toBe(2200)
    expect(results[4].projectedBalance).toBe(2200)
  })

  it('supports negative adjustments', () => {
    const scenario = createScenario('2027-01')

    scenario.adjustments = {
      '2027-01': {
        income: '-300',
        expenses: '-100',
      },
    }

    const results = calculateScenario(budgets, scenario)

    expect(results[0].difference).toBe(-200)
  })

  it('does not modify actual budget records', () => {
    const original = structuredClone(budgets)
    const scenario = createScenario('2027-01')

    scenario.adjustments = {
      '2027-01': {
        income: '800',
        expenses: '100',
      },
    }

    calculateScenario(budgets, scenario)

    expect(budgets).toEqual(original)
  })

  it('resets carry-over adjustments at a manual opening balance', () => {
    const records: BudgetRecords = {
      ...budgets,
      '2027-02': {
        startingFunds: 1000,
        income: [],
        expenses: [],
      },
    }

    const scenario = createScenario('2027-01')

    scenario.adjustments = {
      '2027-01': {
        income: '300',
        expenses: '',
      },
    }

    const results = calculateScenario(records, scenario)

    expect(results[0].projectedBalance).toBe(2300)
    expect(results[1].projectedBalance).toBe(1000)
  })
})