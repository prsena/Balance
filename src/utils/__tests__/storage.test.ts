import { describe, expect, it } from 'vitest'
import { isValidBudgetData } from '../storage'

describe('isValidBudgetData', () => {
  it('accepts an empty budget record', () => {
    expect(
      isValidBudgetData({
        selectedMonth: '2027-01',
        budgets: {},
      })
    ).toBe(true)
  })

  it('rejects invalid month identifiers', () => {
    expect(
      isValidBudgetData({
        selectedMonth: '2027-15',
        budgets: {},
      })
    ).toBe(false)
  })

  it('rejects missing budget records', () => {
    expect(
      isValidBudgetData({
        selectedMonth: '2027-01',
      })
    ).toBe(false)
  })

  it('rejects invalid starting balances', () => {
    expect(
      isValidBudgetData({
        selectedMonth: '2027-01',
        budgets: {
          '2027-01': {
            startingFunds: 'invalid',
            income: [],
            expenses: [],
          },
        },
      })
    ).toBe(false)
  })

  it('rejects invalid transaction amounts', () => {
    expect(
      isValidBudgetData({
        selectedMonth: '2027-01',
        budgets: {
          '2027-01': {
            startingFunds: 1000,
            income: [
              {
                id: '1',
                description: 'Invalid income',
                amount: 'abc',
                completed: true,
              },
            ],
            expenses: [],
          },
        },
      })
    ).toBe(false)
  })
})