import './SummaryCard.css'

/**
 * Defines the properties of a financial summary card
 */
interface SummaryCardProps {
  title: string
  amount: number
  description: string
  variant?: 'default' | 'primary' | 'accent'
}

/**
 * Displays a financial metric in a reusable card
 *
 * @param props - Summary card properties
 * @returns A formatted financial summary card
 */
function SummaryCard({
  title,
  amount,
  description,
  variant = 'default',
}: SummaryCardProps) {

  // format the amount as canadian currency
  const formattedAmount = new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(amount)

  return (
    <article className={`summary-card ${variant}`}>
      <h2 className="summary-title">{title}</h2>

      <p className={`summary-amount ${amount < 0 ? 'negative' : ''}`}>
        {formattedAmount}
      </p>

      <p className="summary-description">
        {description}
      </p>
    </article>
  )
}

export default SummaryCard