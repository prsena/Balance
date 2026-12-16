import SummaryCard from '../components/SummaryCard'
import './Budget.css'
import { useState } from 'react'
import MonthSelector from '../components/MonthSelector'

/**
 * Displays the monthly budget and financial overview
 */
function Budget() {
  // keeps track of the month being viewed
  const [selectedMonth, setSelectedMonth] = useState('2027-01')

  // format the selected month for the page heading
  const formattedMonth = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleDateString('en-CA', {
    month: 'long',
    year: 'numeric',
  })
  
  return (
    <section className="budget-page">

      <div className="budget-header">
        <div>
          <h1>{formattedMonth}</h1>
          <p>Track your spending and plan your month.</p>
        </div>

        <MonthSelector
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
        />
      </div>

      {/* financial overview */}
      <div className="summary-grid">
        <SummaryCard
          title="Current balance"
          amount={0}
          description="Available funds"
          variant="primary"
        />

        <SummaryCard
          title="Total spent"
          amount={0}
          description="Paid expenses this month"
        />

        <SummaryCard
          title="Upcoming expenses"
          amount={0}
          description="Not yet paid"
        />

        <SummaryCard
          title="Projected month-end"
          amount={0}
          description="After planned transactions"
          variant="accent"
        />
      </div>

    </section>
  )
}

export default Budget