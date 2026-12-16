import { Plus, X } from 'lucide-react'
import type { Transaction, TransactionType } from '../types/budget'
import { formatCurrency, toCents } from '../utils/currency'
import './TransactionList.css'

/**
 * Defines the properties of an editable transaction list
 */
interface TransactionListProps {
  type: TransactionType
  transactions: Transaction[]
  onTransactionsChange: (transactions: Transaction[]) => void
}

/**
 * Displays editable income or expense entries
 *
 * @param props - Transaction list properties
 * @returns A reusable transaction management card
 */
function TransactionList({
  type,
  transactions,
  onTransactionsChange,
}: TransactionListProps) {
  const isIncome = type === 'income'

  const title = isIncome ? 'Income' : 'Expenses'
  const completedLabel = isIncome ? 'Received' : 'Paid'
  const pendingLabel = isIncome ? 'Expected' : 'Upcoming'

  // calculate totals in cents before converting back to dollars
  const total =
    transactions.reduce((sum, item) => sum + toCents(item.amount), 0) / 100

  const completedTotal =
    transactions
      .filter((item) => item.completed)
      .reduce((sum, item) => sum + toCents(item.amount), 0) / 100

  const pendingTotal =
    transactions
      .filter((item) => !item.completed)
      .reduce((sum, item) => sum + toCents(item.amount), 0) / 100

  /**
   * Adds an empty transaction to the list
   */
  function addTransaction() {
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      description: '',
      amount: '',
      completed: false,
    }

    onTransactionsChange([...transactions, newTransaction])
  }

  /**
   * Updates the properties of an existing transaction
   *
   * @param id - Transaction identifier
   * @param changes - Properties to update
   */
  function updateTransaction(id: string, changes: Partial<Transaction>) {
    onTransactionsChange(
      transactions.map((item) =>
        item.id === id ? { ...item, ...changes } : item
      )
    )
  }

  /**
   * Removes a transaction from the list
   *
   * @param id - Transaction identifier
   */
  function removeTransaction(id: string) {
    onTransactionsChange(
      transactions.filter((item) => item.id !== id)
    )
  }

  return (
    <section className="transaction-card">
      <div className="transaction-header">
        <h2>{title}</h2>
        <span>{formatCurrency(total)}</span>
      </div>

      {/* column labels */}
      <div className="transaction-labels">
        <span>Description</span>
        <span>Amount</span>
        <span>{completedLabel}</span>
        <span />
      </div>

      {/* empty state */}
      {transactions.length === 0 && (
        <p className="transaction-empty">
          No {isIncome ? 'income' : 'expenses'} added yet
        </p>
      )}

      {/* editable transaction rows */}
      {transactions.map((item, index) => (
        <div className="transaction-row" key={item.id}>
          <input
            type="text"
            value={item.description}
            placeholder={isIncome ? 'Income source' : 'Expense name'}
            aria-label={`${type} ${index + 1} description`}
            onChange={(event) =>
              updateTransaction(item.id, {
                description: event.target.value,
              })
            }
          />

          <div className="transaction-amount">
            <span>$</span>

            <input
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              value={item.amount}
              aria-label={`${type} ${index + 1} amount`}
              onChange={(event) => {
                const value = event.target.value

                // only allow positive amounts with up to two decimal places
                if (/^\d*(\.\d{0,2})?$/.test(value)) {
                  updateTransaction(item.id, {
                    amount: value,
                  })
                }
              }}
            />
          </div>

          <input
            type="checkbox"
            checked={item.completed}
            aria-label={`${completedLabel} ${type} ${index + 1}`}
            onChange={(event) =>
              updateTransaction(item.id, {
                completed: event.target.checked,
              })
            }
          />

          <button
            className="transaction-remove"
            aria-label={`Remove ${type} ${index + 1}`}
            onClick={() => removeTransaction(item.id)}
          >
            <X size={16} />
          </button>
        </div>
      ))}

      <button
        className="transaction-add"
        onClick={addTransaction}
      >
        <Plus size={16} />
        Add {type}
      </button>

      {/* actual and pending totals */}
      <div className="transaction-footer">
        <span>
          {completedLabel}: <strong>{formatCurrency(completedTotal)}</strong>
        </span>

        <span>
          {pendingLabel}: <strong>{formatCurrency(pendingTotal)}</strong>
        </span>
      </div>
    </section>
  )
}

export default TransactionList