import { describe, expect, it } from 'vitest'
import type { BudgetRecords, MonthlyBudget } from '../../types/budget'

import {
  calculateBudget,
  createEmptyBudget,
  resolveMonthlyBudget,
} from '../budget'

describe('calculateBudget', () => {
  it('returns zero balances for an empty budget', () => {
    const result = calculateBudget(createEmptyBudget())

    expect(result.currentBalance).toBe(0)
    expect(result.totalSpent).toBe(0)
    expect(result.upcomingExpenses).toBe(0)
    expect(result.projectedBalance).toBe(0)
  })

  it('calculates actual and projected balances correctly', () => {
    const budget: MonthlyBudget = {
      startingFunds: 7000,
      income: [
        {
          id: '1',
          description: 'Employment',
          amount: '500',
          completed: true,
        },
        {
          id: '2',
          description: 'Expected income',
          amount: '300',
          completed: false,
        },
      ],
      expenses: [
        {
          id: '3',
          description: 'Groceries',
          amount: '120',
          completed: true,
        },
        {
          id: '4',
          description: 'Phone bill',
          amount: '65',
          completed: true,
        },
        {
          id: '5',
          description: 'Tuition',
          amount: '3572.83',
          completed: false,
        },
      ],
    }

    const result = calculateBudget(budget)

    expect(result.currentBalance).toBe(7315)
    expect(result.totalSpent).toBe(185)
    expect(result.upcomingExpenses).toBe(3572.83)
    expect(result.projectedBalance).toBe(4042.17)
  })

  it('supports negative projected balances', () => {
    const budget: MonthlyBudget = {
      startingFunds: 100,
      income: [],
      expenses: [
        {
          id: '1',
          description: 'Bill',
          amount: '150',
          completed: false,
        },
      ],
    }

    const result = calculateBudget(budget)

    expect(result.currentBalance).toBe(100)
    expect(result.projectedBalance).toBe(-50)
  })

  it('avoids floating point errors when calculating currency', () => {
    const budget: MonthlyBudget = {
      startingFunds: 0,
      income: [
        {
          id: '1',
          description: 'Income A',
          amount: '0.10',
          completed: true,
        },
        {
          id: '2',
          description: 'Income B',
          amount: '0.20',
          completed: true,
        },
      ],
      expenses: [],
    }

    expect(calculateBudget(budget).currentBalance).toBe(0.30)
  })
})

describe('resolveMonthlyBudget', () => {
  const budgets: BudgetRecords = {
    '2027-01': {
      startingFunds: 3000,
      income: [],
      expenses: [
        {
          id: '1',
          description: 'Rent',
          amount: '1000',
          completed: false,
        },
      ],
    },
  }

  it('carries projected balances into the following month', () => {
    const result = resolveMonthlyBudget(budgets, '2027-02')

    expect(result.openingFunds).toBe(2000)
    expect(result.isProjectedOpening).toBe(true)
  })

  it('carries balances across months without records', () => {
    const result = resolveMonthlyBudget(budgets, '2027-05')

    expect(result.openingFunds).toBe(2000)
  })

  it('prioritizes manually entered starting funds', () => {
    const records: BudgetRecords = {
      ...budgets,
      '2027-02': {
        startingFunds: 500,
        income: [],
        expenses: [],
      },
    }

    const result = resolveMonthlyBudget(records, '2027-02')

    expect(result.openingFunds).toBe(500)
    expect(result.isProjectedOpening).toBe(false)
  })

  it('treats zero as a valid manual balance', () => {
    const records: BudgetRecords = {
      ...budgets,
      '2027-02': {
        startingFunds: 0,
        income: [],
        expenses: [],
      },
    }

    const result = resolveMonthlyBudget(records, '2027-02')

    expect(result.openingFunds).toBe(0)
  })
})