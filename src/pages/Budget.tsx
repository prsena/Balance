import SummaryCard from '../components/SummaryCard'
import MonthSelector from '../components/MonthSelector'
import StartingFunds from '../components/StartingFunds'
import TransactionList from '../components/TransactionList'
import SpendingBreakdown from '../components/SpendingBreakdown'

import type { BudgetRecords, MonthlyBudget } from '../types/budget'
import {
  createEmptyBudget,
  resolveMonthlyBudget,
} from '../utils/budget'

import './Budget.css'

/**
 * Defines the properties required by the budget page
 */
interface BudgetProps {
  selectedMonth: string
  onMonthChange: (month: string) => void
  budgets: BudgetRecords
  onBudgetChange: (changes: Partial<MonthlyBudget>) => void
}

/**
 * Displays and manages the selected monthly budget
 *
 * @param props - Monthly budget properties
 * @returns The budget dashboard
 */
function Budget({
  selectedMonth,
  onMonthChange,
  budgets,
  onBudgetChange,
}: BudgetProps) {
  // retrieve the selected month's financial records
  const budget = budgets[selectedMonth] ?? createEmptyBudget()

  const formattedMonth = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleDateString('en-CA', {
    month: 'long',
    year: 'numeric',
  })

  // resolve balances including previous months
  const summary = resolveMonthlyBudget(budgets, selectedMonth)

  return (
    <section className="budget-page">
      <div className="budget-header">
        <div>
          <h1>{formattedMonth}</h1>
          <p>Track your spending and plan your month.</p>
        </div>

        <MonthSelector
          selectedMonth={selectedMonth}
          onMonthChange={onMonthChange}
        />
      </div>

      {/* financial overview */}
      <div className="summary-grid">
        <SummaryCard
          title="Current balance"
          amount={summary.currentBalance}
          description={
            summary.isProjectedOpening
              ? 'Based on projected opening funds'
              : 'Available funds'
          }
          variant="primary"
        />

        <SummaryCard
          title="Total spent"
          amount={summary.totalSpent}
          description="Paid expenses this month"
        />

        <SummaryCard
          title="Upcoming expenses"
          amount={summary.upcomingExpenses}
          description="Not yet paid"
        />

        <SummaryCard
          title="Projected month-end"
          amount={summary.projectedBalance}
          description="After planned transactions"
          variant="accent"
        />
      </div>

      {/* monthly budget inputs */}
      <div className="budget-content">
        <div className="budget-left">
          <StartingFunds
            amount={summary.openingFunds}
            isAutomatic={budget.startingFunds === null}
            isProjected={summary.isProjectedOpening}
            onAmountChange={(startingFunds) =>
              onBudgetChange({ startingFunds })
            }
          />

          <TransactionList
            type="income"
            transactions={budget.income}
            onTransactionsChange={(income) =>
              onBudgetChange({ income })
            }
          />
        </div>

        <div className="budget-right">
          <TransactionList
            type="expense"
            transactions={budget.expenses}
            onTransactionsChange={(expenses) =>
              onBudgetChange({ expenses })
            }
          />

          <SpendingBreakdown
            totalSpent={summary.totalSpent}
            upcomingExpenses={summary.upcomingExpenses}
            projectedBalance={summary.projectedBalance}
          />
        </div>
      </div>
    </section>
  )
}

export default Budget