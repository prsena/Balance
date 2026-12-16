import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SummaryCard from '../components/SummaryCard'
import type { BudgetRecords } from '../types/budget'
import {
  getYearlyHistory,
  calculateYearlySummary,
} from '../utils/history'
import { formatCurrency } from '../utils/currency'
import './History.css'
import CashFlowChart from '../components/CashflowChart'

/**
 * Defines the properties required by the history page
 */
interface HistoryProps {
  budgets: BudgetRecords
  selectedMonth: string
  onMonthSelect: (month: string) => void
}

/**
 * Displays annual financial summaries and monthly budget records
 *
 * @param props - History page properties
 * @returns The financial history dashboard
 */
function History({
  budgets,
  selectedMonth,
  onMonthSelect,
}: HistoryProps) {
  // default to the year currently selected in the budget page
  const [year, setYear] = useState(
    Number(selectedMonth.split('-')[0])
  )

  const history = getYearlyHistory(budgets, year)
  const summary = calculateYearlySummary(budgets, year)

  return (
    <section className="history-page">
      <div className="history-header">
        <div>
          <h1>History</h1>
          <p>Review your monthly income, spending, and balances.</p>
        </div>

        {/* year navigation */}
        <div className="year-selector">
          <button
            className="year-nav-button"
            onClick={() => setYear(year - 1)}
            disabled={year <= 1900}
            aria-label="Previous year"
          >
            <ChevronLeft size={18} />
          </button>

          <span>{year}</span>

          <button
            className="year-nav-button"
            onClick={() => setYear(year + 1)}
            disabled={year >= 9999}
            aria-label="Next year"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* annual financial overview */}
      <div className="history-summary">
        <SummaryCard
          title="Total income received"
          amount={summary.totalIncome}
          description={`Received income in ${year}`}
        />

        <SummaryCard
          title="Total spent"
          amount={summary.totalSpent}
          description={`Paid expenses in ${year}`}
        />

        <SummaryCard
          title="Net cash flow"
          amount={summary.netCashFlow}
          description="Received income minus paid expenses"
          variant="accent"
        />
      </div>

      <CashFlowChart records={history} />

      {/* monthly financial records */}
      <section className="history-card">
        <h2>Monthly overview</h2>

        <div className="history-table-container">
          <table className="history-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Received income</th>
                <th>Total spent</th>
                <th>Current balance</th>
                <th>Projected closing</th>
              </tr>
            </thead>

            <tbody>
              {history.map((record) => (
                <tr key={record.month}>
                  <td>
                    <button
                      className="history-month-button"
                      onClick={() => onMonthSelect(record.month)}
                    >
                      {new Date(
                        `${record.month}-01T00:00:00`
                      ).toLocaleDateString('en-CA', {
                        month: 'long',
                      })}
                    </button>
                  </td>

                  <td>
                    {record.hasRecord
                      ? formatCurrency(record.receivedIncome)
                      : '—'}
                  </td>

                  <td>
                    {record.hasRecord
                      ? formatCurrency(record.totalSpent)
                      : '—'}
                  </td>

                  <td>
                    {record.hasRecord
                      ? formatCurrency(record.currentBalance)
                      : '—'}

                    {record.hasRecord && record.isProjectedOpening && (
                      <span className="projected-marker">*</span>
                    )}
                  </td>

                  <td
                    className={
                      record.hasRecord && record.projectedBalance < 0
                        ? 'history-negative'
                        : 'history-balance'
                    }
                  >
                    {record.hasRecord
                      ? formatCurrency(record.projectedBalance)
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="history-note">
          Select a month to view or edit its budget. Balances marked with
          an asterisk include projected carry-over.
        </p>
      </section>
    </section>
  )
}

export default History