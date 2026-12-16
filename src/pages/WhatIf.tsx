import SummaryCard from '../components/SummaryCard'
import type { BudgetRecords } from '../types/budget'
import type { Scenario, ScenarioAdjustment } from '../types/scenario'
import { calculateScenario, shiftMonth } from '../utils/scenario'
import { formatCurrency } from '../utils/currency'
import './WhatIf.css'

/**
 * Defines the properties required by the what-if page
 */
interface WhatIfProps {
  budgets: BudgetRecords
  scenario: Scenario
  onScenarioChange: (scenario: Scenario) => void
}

/**
 * Displays hypothetical financial projections across multiple months
 *
 * @param props - Scenario and budget properties
 * @returns The what-if simulator page
 */
function WhatIf({
  budgets,
  scenario,
  onScenarioChange,
}: WhatIfProps) {
  const results = calculateScenario(budgets, scenario)

  // use the final month for the summary cards
  const finalResult = results[results.length - 1]

  /**
   * Updates the selected scenario month range
   *
   * @param startMonth - Starting month
   * @param endMonth - Ending month
   */
  function updateRange(startMonth: string, endMonth: string) {
    if (!startMonth || !endMonth) return

    const maximumEndMonth = shiftMonth(startMonth, 59)

    // prevent invalid or excessively long date ranges
    const validEndMonth =
      endMonth < startMonth
        ? startMonth
        : endMonth > maximumEndMonth
          ? maximumEndMonth
          : endMonth

    onScenarioChange({
      ...scenario,
      startMonth,
      endMonth: validEndMonth,
    })
  }

  /**
   * Updates a hypothetical adjustment for a specific month
   *
   * @param month - Month identifier
   * @param field - Income or expense adjustment
   * @param value - Updated adjustment amount
   */
  function updateAdjustment(
    month: string,
    field: keyof ScenarioAdjustment,
    value: string
  ) {
    // allow signed amounts with up to two decimal places
    if (!/^-?\d*(\.\d{0,2})?$/.test(value)) return

    const existingAdjustment = scenario.adjustments[month] ?? {
      income: '',
      expenses: '',
    }

    onScenarioChange({
      ...scenario,
      adjustments: {
        ...scenario.adjustments,
        [month]: {
          ...existingAdjustment,
          [field]: value,
        },
      },
    })
  }

  /**
   * Removes all hypothetical adjustments
   */
  function resetScenario() {
    onScenarioChange({
      ...scenario,
      adjustments: {},
    })
  }

  return (
    <section className="what-if-page">
      <div className="what-if-header">
        <h1>What-if</h1>
        <p>Explore different financial decisions without changing your budget.</p>
      </div>

      {/* scenario date range */}
      <div className="scenario-range">
        <div className="scenario-field">
          <label htmlFor="scenario-start">From</label>

          <input
            id="scenario-start"
            type="month"
            value={scenario.startMonth}
            onChange={(event) =>
              updateRange(event.target.value, scenario.endMonth)
            }
          />
        </div>

        <div className="scenario-field">
          <label htmlFor="scenario-end">Through</label>

          <input
            id="scenario-end"
            type="month"
            min={scenario.startMonth}
            max={shiftMonth(scenario.startMonth, 59)}
            value={scenario.endMonth}
            onChange={(event) =>
              updateRange(scenario.startMonth, event.target.value)
            }
          />
        </div>
      </div>

      {/* scenario overview */}
      <div className="scenario-summary">
        <SummaryCard
          title="Original forecast"
          amount={finalResult?.originalBalance ?? 0}
          description="Without hypothetical adjustments"
        />

        <SummaryCard
          title="What-if forecast"
          amount={finalResult?.projectedBalance ?? 0}
          description="After hypothetical adjustments"
          variant="accent"
        />

        <SummaryCard
          title="Difference"
          amount={finalResult?.difference ?? 0}
          description="Compared to the original forecast"
          variant="primary"
        />
      </div>

      {/* monthly scenario adjustments */}
      <div className="scenario-card">
        <div className="scenario-card-header">
          <h2>Monthly adjustments</h2>

          <button
            className="scenario-reset"
            onClick={resetScenario}
          >
            Reset adjustments
          </button>
        </div>

        <p className="scenario-description">
          Use negative amounts to simulate lower income or reduced spending.
        </p>

        <div className="scenario-table-container">
          <table className="scenario-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Original forecast</th>
                <th>Extra income</th>
                <th>Extra spending</th>
                <th>What-if forecast</th>
              </tr>
            </thead>

            <tbody>
              {results.map((result) => (
                <tr key={result.month}>
                  <td>
                    {new Date(
                      `${result.month}-01T00:00:00`
                    ).toLocaleDateString('en-CA', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </td>

                  <td>{formatCurrency(result.originalBalance)}</td>

                  <td>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      aria-label={`Extra income for ${result.month}`}
                      value={
                        scenario.adjustments[result.month]?.income ?? ''
                      }
                      onChange={(event) =>
                        updateAdjustment(
                          result.month,
                          'income',
                          event.target.value
                        )
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      aria-label={`Extra spending for ${result.month}`}
                      value={
                        scenario.adjustments[result.month]?.expenses ?? ''
                      }
                      onChange={(event) =>
                        updateAdjustment(
                          result.month,
                          'expenses',
                          event.target.value
                        )
                      }
                    />
                  </td>

                  <td
                    className={
                      result.projectedBalance < 0
                        ? 'negative-forecast'
                        : 'scenario-forecast'
                    }
                  >
                    {formatCurrency(result.projectedBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="scenario-description">
          Adjustments carry forward unless a month has a manually entered
          starting balance. Months without budget records assume no
          additional income or expenses.
        </p>
      </div>
    </section>
  )
}

export default WhatIf