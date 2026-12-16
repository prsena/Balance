import { ChevronLeft, ChevronRight } from 'lucide-react'
import './MonthSelector.css'

/**
 * Defines the properties required for month navigation
 */
interface MonthSelectorProps {
  selectedMonth: string
  onMonthChange: (month: string) => void
}

/**
 * Allows users to navigate between months or select a specific month
 *
 * @param props - Month selector properties
 * @returns The month navigation component
 */
function MonthSelector({
  selectedMonth,
  onMonthChange,
}: MonthSelectorProps) {

  /**
   * Moves the selected month forward or backward
   *
   * @param offset - Number of months to move
   */
  function changeMonth(offset: number) {
    const [year, month] = selectedMonth.split('-').map(Number)

    // date handles transitions between years automatically
    const date = new Date(year, month - 1 + offset, 1)

    const newYear = date.getFullYear()
    const newMonth = String(date.getMonth() + 1).padStart(2, '0')

    onMonthChange(`${newYear}-${newMonth}`)
  }

  return (
    <div className="month-selector">
      <button
        className="month-nav-button"
        onClick={() => changeMonth(-1)}
        aria-label="Previous month"
      >
        <ChevronLeft size={18} />
      </button>

      <input
        type="month"
        className="month-input"
        value={selectedMonth}
        onChange={(event) => {
          if (event.target.value) {
            onMonthChange(event.target.value)
          }
        }}
        aria-label="Select month"
      />

      <button
        className="month-nav-button"
        onClick={() => changeMonth(1)}
        aria-label="Next month"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  )
}

export default MonthSelector