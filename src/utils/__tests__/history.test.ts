import { describe, expect, it } from 'vitest'
import type { BudgetRecords } from '../../types/budget'

import {
  calculateYearlySummary,
  getYearlyHistory,
} from '../history'

describe('getYearlyHistory', () => {
  it('returns all twelve months of the selected year', () => {
    const history = getYearlyHistory({}, 2027)

    expect(history).toHaveLength(12)
    expect(history[0].month).toBe('2027-01')
    expect(history[11].month).toBe('2027-12')
  })

  it('marks months without records as empty', () => {
    const history = getYearlyHistory({}, 2027)

    expect(history.every((record) => !record.hasRecord)).toBe(true)
  })

  it('marks deleted transaction records as empty', () => {
    const budgets: BudgetRecords = {
      '2027-02': {
        startingFunds: null,
        income: [],
        expenses: [],
      },
    }

    const history = getYearlyHistory(budgets, 2027)

    expect(history[1].hasRecord).toBe(false)
  })

  it('recognizes a manual zero balance as a record', () => {
    const budgets: BudgetRecords = {
      '2027-01': {
        startingFunds: 0,
        income: [],
        expenses: [],
      },
    }

    const history = getYearlyHistory(budgets, 2027)

    expect(history[0].hasRecord).toBe(true)
  })
})

describe('calculateYearlySummary', () => {
  it('only includes actual received income and paid expenses', () => {
    const budgets: BudgetRecords = {
      '2027-01': {
        startingFunds: 7000,
        income: [
          {
            id: '1',
            description: 'Employment',
            amount: '1000',
            completed: true,
          },
          {
            id: '2',
            description: 'Expected income',
            amount: '500',
            completed: false,
          },
        ],
        expenses: [
          {
            id: '3',
            description: 'Groceries',
            amount: '200',
            completed: true,
          },
          {
            id: '4',
            description: 'Rent',
            amount: '1200',
            completed: false,
          },
        ],
      },
    }

    const summary = calculateYearlySummary(budgets, 2027)

    expect(summary.totalIncome).toBe(1000)
    expect(summary.totalSpent).toBe(200)
    expect(summary.netCashFlow).toBe(800)
  })
})