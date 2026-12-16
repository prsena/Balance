import './StartingFunds.css'

/**
 * Defines the properties for the starting funds input
 */
interface StartingFundsProps {
  amount: number
  isAutomatic: boolean
  isProjected: boolean
  onAmountChange: (amount: number | null) => void
}

/**
 * Displays and manages the opening balance for a month
 *
 * @param props - Starting funds properties
 * @returns The starting funds input card
 */
function StartingFunds({
  amount,
  isAutomatic,
  isProjected,
  onAmountChange,
}: StartingFundsProps) {
  return (
    <section className="starting-funds">
      <h2>Starting funds</h2>

      <label htmlFor="starting-amount">
        Balance at the beginning of the month
      </label>

      <div className="currency-input">
        <span>$</span>

        <input
          id="starting-amount"
          type="number"
          step="0.01"
          value={amount === 0 ? '' : amount}
          placeholder="0.00"
          onChange={(event) =>
            onAmountChange(Number(event.target.value))
          }
        />
      </div>

      {/* indicate where the starting balance came from */}
      <div className="starting-funds-footer">
        <span>
          {isAutomatic
            ? isProjected
              ? 'Projected carry-over'
              : 'Automatic carry-over'
            : 'Manual balance'}
        </span>

        {!isAutomatic && (
          <button
            className="carry-over-button"
            onClick={() => onAmountChange(null)}
          >
            Use carry-over
          </button>
        )}
      </div>
    </section>
  )
}

export default StartingFunds