import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { Download, ShieldCheck, Upload } from 'lucide-react'

import type { BudgetData } from '../types/budget'
import {
  exportBudgetData,
  importBudgetData,
} from '../utils/storage'

import './DataControls.css'

/**
 * Defines the properties required by the data controls
 */
interface DataControlsProps {
  data: BudgetData
  onImport: (data: BudgetData) => boolean
}

/**
 * Provides local budget backup and restoration controls
 *
 * @param props - Budget data and import callback
 * @returns The application data controls
 */
function DataControls({ data, onImport }: DataControlsProps) {
  const fileInput = useRef<HTMLInputElement>(null)

  // display feedback after importing or exporting data
  const [message, setMessage] = useState('')
  const [hasError, setHasError] = useState(false)

  /**
   * Downloads the current budget as a JSON backup
   */
  function handleExport() {
    try {
      exportBudgetData(data)
      setHasError(false)
      setMessage('Backup prepared for download')
    } catch {
      setHasError(true)
      setMessage('Unable to export budget data')
    }
  }

  /**
   * Validates and restores the selected backup file
   *
   * @param event - File input change event
   */
  async function handleImport(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0]

    if (!file) return

    try {
      const importedData = await importBudgetData(file)

      // confirm before replacing existing financial records
      const confirmed = window.confirm(
        'Importing this backup will replace your current budget records. Continue?'
      )

      if (!confirmed) return

      const saved = onImport(importedData)

      setHasError(!saved)

      setMessage(
        saved
          ? 'Budget data restored successfully'
          : 'Data restored but could not be saved locally'
      )
    } catch {
      setHasError(true)
      setMessage('Invalid or unsupported Balance backup file')
    } finally {
      // allow the same file to be selected again
      event.target.value = ''
    }
  }

  return (
    <footer className="data-controls">
      <div className="data-controls-row">
        <div className="data-privacy">
          <ShieldCheck size={16} />
          <span>Your data is stored on this device</span>
        </div>

        <div className="data-actions">
          <button onClick={handleExport}>
            <Download size={16} />
            Export data
          </button>

          <button onClick={() => fileInput.current?.click()}>
            <Upload size={16} />
            Import data
          </button>
        </div>

        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          onChange={handleImport}
          hidden
        />
      </div>

      {message && (
        <p
          className={`data-message ${hasError ? 'error' : ''}`}
          role="status"
        >
          {message}
        </p>
      )}
    </footer>
  )
}

export default DataControls