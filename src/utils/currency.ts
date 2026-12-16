/**
 * Formats an amount in Canadian dollars
 *
 * @param amount - Amount in dollars
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(amount)
}

/**
 * Converts a dollar amount into integer cents
 *
 * @param amount - Amount in dollars
 * @returns Amount in cents
 */
export function toCents(amount: string | number): number {
  const value = Number(amount)

  // handle empty or incomplete inputs
  if (!Number.isFinite(value)) {
    return 0
  }

  return Math.round(value * 100)
}