import type { BudgetData, MonthlyBudget, Transaction } from '../types/budget'

const STORAGE_KEY = 'balance-budget-v1'
const BACKUP_VERSION = 1

/**
 * Checks whether a value is a valid month identifier
 *
 * @param value - Value to validate
 * @returns Whether the value is a valid month
 */
function isValidMonth(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^\d{4}-(0[1-9]|1[0-2])$/.test(value)
  )
}

/**
 * Validates an individual transaction
 *
 * @param value - Transaction data to validate
 * @returns Whether the transaction is valid
 */
function isValidTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== 'object') return false

  const item = value as Partial<Transaction>

  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.description === 'string' &&
    typeof item.amount === 'string' &&
    /^\d*(\.\d{0,2})?$/.test(item.amount) &&
    Number.isSafeInteger(
      Math.round(Number(item.amount === '.' ? 0 : item.amount) * 100)
    ) &&
    typeof item.completed === 'boolean'
  )
}

/**
 * Validates a list of transactions
 *
 * @param value - Transaction list to validate
 * @returns Whether the list contains valid and unique transactions
 */
function isValidTransactionList(
  value: unknown
): value is Transaction[] {
  if (!Array.isArray(value) || !value.every(isValidTransaction)) {
    return false
  }

  const ids = value.map((item) => item.id)

  return new Set(ids).size === ids.length
}

/**
 * Validates the financial records for a month
 *
 * @param value - Monthly budget data
 * @returns Whether the monthly budget is valid
 */
function isValidMonthlyBudget(
  value: unknown
): value is MonthlyBudget {
  if (!value || typeof value !== 'object') return false

  const budget = value as Partial<MonthlyBudget>

  return (
    (
      budget.startingFunds === null ||
      (
        typeof budget.startingFunds === 'number' &&
        Number.isSafeInteger(
          Math.round(budget.startingFunds * 100)
        )
      )
    ) &&
    isValidTransactionList(budget.income) &&
    isValidTransactionList(budget.expenses)
  )
}

/**
 * Validates the complete budget data structure
 *
 * @param value - Application data to validate
 * @returns Whether the data matches the budget schema
 */
export function isValidBudgetData(
  value: unknown
): value is BudgetData {
  if (!value || typeof value !== 'object') return false

  const data = value as Partial<BudgetData>

  if (
    !isValidMonth(data.selectedMonth) ||
    !data.budgets ||
    typeof data.budgets !== 'object' ||
    Array.isArray(data.budgets)
  ) {
    return false
  }

  return Object.entries(data.budgets).every(
    ([month, budget]) =>
      isValidMonth(month) && isValidMonthlyBudget(budget)
  )
}

/**
 * Retrieves saved budget data from local storage
 *
 * @returns Saved data or default application data
 */
export function loadBudgetData(): BudgetData {
  const defaultData: BudgetData = {
    selectedMonth: '2027-01',
    budgets: {},
  }

  try {
    const savedData = localStorage.getItem(STORAGE_KEY)

    if (!savedData) return defaultData

    const parsedData: unknown = JSON.parse(savedData)

    return isValidBudgetData(parsedData)
      ? parsedData
      : defaultData
  } catch (error) {
    console.error('Unable to load budget data', error)
    return defaultData
  }
}

/**
 * Saves the current budget data to local storage
 *
 * @param data - Application data to save
 * @returns Whether the save was successful
 */
export function saveBudgetData(data: BudgetData): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch (error) {
    console.error('Unable to save budget data', error)
    return false
  }
}

/**
 * Downloads a JSON backup of the current budget records
 *
 * @param data - Application data to export
 */
export function exportBudgetData(data: BudgetData) {
  const backup = {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  }

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: 'application/json' }
  )

  // create a temporary download link
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  const date = new Date().toISOString().split('T')[0]

  link.href = url
  link.download = `balance-backup-${date}.json`

  document.body.appendChild(link)
  link.click()
  link.remove()

  // release the temporary file URL
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/**
 * Reads and validates a Balance backup file
 *
 * @param file - JSON backup file selected by the user
 * @returns Validated budget data
 * @throws An error when the backup is invalid or unsupported
 */
export async function importBudgetData(
  file: File
): Promise<BudgetData> {
  // prevent excessively large files from being processed
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Backup file is too large')
  }

  const content = await file.text()
  const backup = JSON.parse(content)

  if (
    !backup ||
    backup.version !== BACKUP_VERSION ||
    !isValidBudgetData(backup.data)
  ) {
    throw new Error('Invalid or unsupported Balance backup')
  }

  return backup.data
}