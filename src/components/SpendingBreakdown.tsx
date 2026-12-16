import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../utils/currency'
import './SpendingBreakdown.css'

/**
 * Defines the financial values used by the spending breakdown
 */
interface SpendingBreakdownProps {
  totalSpent: number
  upcomingExpenses: number
  projectedBalance: number
}

/**
 * Visualizes monthly spending and remaining funds in a donut chart
 *
 * @param props - Financial breakdown properties
 * @returns The monthly spending breakdown
 */
function SpendingBreakdown({
  totalSpent,
  upcomingExpenses,
  projectedBalance,
}: SpendingBreakdownProps) {
  const remaining = Math.max(0, projectedBalance)
  const hasShortfall = projectedBalance < 0

  // use the existing balance color palette
  const breakdown = [
    {
      name: 'Spent',
      value: totalSpent,
      color: '#b69b83',
    },
    {
      name: 'Upcoming expenses',
      value: upcomingExpenses,
      color: '#d8c8ac',
    },
    {
      name: 'Projected remaining',
      value: remaining,
      color: '#8ba487',
    },
  ]

  // exclude empty segments from the chart
  const chartData = breakdown.filter((item) => item.value > 0)

  // display a neutral ring when no funds are recorded
  const displayData =
    chartData.length > 0
      ? chartData
      : [
          {
            name: 'No funds',
            value: 1,
            color: '#e1e5dd',
          },
        ]

  return (
    <section className="spending-breakdown">
      <h2>Spending breakdown</h2>

      <div className="breakdown-content">
        {/* donut chart */}
        <div className="breakdown-chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={displayData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="72%"
                outerRadius="96%"
                stroke="none"
                startAngle={90}
                endAngle={-270}
                isAnimationActive={false}
              >
                {displayData.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* amount displayed in the center of the donut */}
          <div className="breakdown-center">
            <span>
              {hasShortfall ? 'Shortfall' : 'Remaining'}
            </span>

            <strong className={hasShortfall ? 'negative' : ''}>
              {formatCurrency(Math.abs(projectedBalance))}
            </strong>
          </div>
        </div>

        {/* breakdown legend */}
        <div className="breakdown-legend">
          {breakdown.map((item) => (
            <div className="breakdown-item" key={item.name}>
              <span
                className="breakdown-indicator"
                style={{ backgroundColor: item.color }}
              />

              <div className="breakdown-details">
                <span>{item.name}</span>
                <strong>{formatCurrency(item.value)}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {hasShortfall && (
        <div className="breakdown-warning">
          Projected shortfall of{' '}
          <strong>
            {formatCurrency(Math.abs(projectedBalance))}
          </strong>
        </div>
      )}
    </section>
  )
}

export default SpendingBreakdown