import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatCurrency } from "../utils/currency";
import "./CashflowChart.css";

/**
 * Represents the monthly financial values displayed in the chart
 */
interface CashFlowRecord {
  month: string;
  hasRecord: boolean;
  receivedIncome: number;
  totalSpent: number;
}

/**
 * Defines the properties required by the cash flow chart
 */
interface CashFlowChartProps {
  records: CashFlowRecord[];
}

/**
 * Compares received income and paid expenses across the year
 *
 * @param props - Monthly cash flow records
 * @returns A grouped bar chart of monthly cash flow
 */
function CashFlowChart({ records }: CashFlowChartProps) {
  const hasData = records.some((record) => record.hasRecord);

  // convert monthly records into chart-friendly data
  const chartData = records.map((record) => ({
    month: new Date(`${record.month}-01T00:00:00`).toLocaleDateString("en-CA", {
      month: "short",
    }),
    income: record.hasRecord ? record.receivedIncome : null,
    expenses: record.hasRecord ? record.totalSpent : null,
  }));

  return (
    <section className="cash-flow-card">
      <h2>Monthly cash flow</h2>
      <p>Compare your actual income and spending throughout the year.</p>

      {hasData ? (
        <>
          <div className="cash-flow-scroll">
            <div className="cash-flow-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 16, right: 8, left: 8, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#e1e5dd"
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#747d74", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#747d74", fontSize: 12 }}
                    tickFormatter={(value) =>
                      `$${Number(value).toLocaleString("en-CA", {
                        notation: "compact",
                        maximumFractionDigits: 1,
                      })}`
                    }
                  />

                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value ?? 0))}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e1e5dd",
                    }}
                  />

                  <Bar
                    dataKey="income"
                    name="Income received"
                    fill="#647b65"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={36}
                  />

                  <Bar
                    dataKey="expenses"
                    name="Paid expenses"
                    fill="#b69b83"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* custom chart legend */}
          <div className="cash-flow-legend">
            <div className="cash-flow-legend-item">
              <span
                className="cash-flow-indicator"
                style={{ backgroundColor: "#647b65" }}
                aria-hidden="true"
              />
              <span>Income received</span>
            </div>

            <div className="cash-flow-legend-item">
              <span
                className="cash-flow-indicator"
                style={{ backgroundColor: "#b69b83" }}
                aria-hidden="true"
              />
              <span>Paid expenses</span>
            </div>
          </div>
        </>
      ) : (
        <div className="cash-flow-empty">
          No financial records for this year yet
        </div>
      )}
    </section>
  );
}

export default CashFlowChart;
