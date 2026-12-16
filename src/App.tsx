import { useEffect, useState } from 'react'

import Navbar from './components/Navbar'
import DataControls from './components/DataControls'

import Budget from './pages/Budget'
import WhatIf from './pages/WhatIf'
import History from './pages/History'

import type { BudgetData, MonthlyBudget } from './types/budget'
import type { Scenario } from './types/scenario'

import { createEmptyBudget } from './utils/budget'
import { loadBudgetData, saveBudgetData } from './utils/storage'
import { createScenario } from './utils/scenario'

import './App.css'

/**
 * Represents the available application pages
 */
type Tab = 'Budget' | 'What-if' | 'History'

/**
 * Retrieves the selected tab from the current URL
 *
 * @returns The active application tab
 */
function getActiveTab(): Tab {
  const hash = window.location.hash.toLowerCase()

  switch (hash) {
    case '#what-if':
      return 'What-if'

    case '#history':
      return 'History'

    default:
      return 'Budget'
  }
}

/**
 * Manages application navigation, budgets, and hypothetical scenarios
 */
function App() {
  // initialize the selected tab from the URL
  const [activeTab, setActiveTab] = useState<Tab>(getActiveTab)

  // load saved budget records
  const [data, setData] = useState<BudgetData>(loadBudgetData)

  const [saveFailed, setSaveFailed] = useState(false)

  // keep hypothetical adjustments separate from actual records
  const [scenario, setScenario] = useState<Scenario>(() =>
    createScenario(data.selectedMonth)
  )

  // synchronize navigation with browser back and forward buttons
  useEffect(() => {
    function handleHashChange() {
      setActiveTab(getActiveTab())
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  /**
   * Changes the active tab and updates the URL
   *
   * @param tab - Tab to navigate to
   */
  function navigateTo(tab: Tab) {
    setActiveTab(tab)
    window.location.hash = tab.toLowerCase()
  }

  /**
   * Updates application data and saves it locally
   *
   * @param updatedData - Updated application data
   * @returns Whether the save was successful
   */
  function updateData(updatedData: BudgetData): boolean {
    setData(updatedData)

    const saved = saveBudgetData(updatedData)

    setSaveFailed(!saved)

    return saved
  }

  /**
   * Changes the selected budget month
   *
   * @param month - New month identifier
   */
  function changeMonth(month: string) {
    updateData({
      ...data,
      selectedMonth: month,
    })
  }

  /**
   * Opens the budget page for a selected historical month
   *
   * @param month - Month identifier
   */
  function openMonth(month: string) {
    changeMonth(month)
    navigateTo('Budget')
  }

  /**
   * Updates financial records for the selected month
   *
   * @param changes - Budget properties to update
   */
  function updateBudget(changes: Partial<MonthlyBudget>) {
    updateData({
      ...data,
      budgets: {
        ...data.budgets,
        [data.selectedMonth]: {
          ...(data.budgets[data.selectedMonth] ?? createEmptyBudget()),
          ...changes,
        },
      },
    })
  }

  /**
   * Restores budget records from an imported backup
   *
   * @param importedData - Validated backup data
   * @returns Whether the restored data was saved successfully
   */
  function restoreBudget(importedData: BudgetData): boolean {
    const saved = updateData(importedData)

    // reset temporary scenarios when replacing budget records
    setScenario(createScenario(importedData.selectedMonth))
    navigateTo('Budget')

    return saved
  }

  return (
    <>
      <Navbar
        activeTab={activeTab}
        onTabChange={navigateTo}
      />

      <main className="page-container">
        {saveFailed && (
          <p className="storage-warning" role="alert">
            Unable to save your budget. Changes may be lost on refresh.
          </p>
        )}

        {activeTab === 'Budget' && (
          <Budget
            selectedMonth={data.selectedMonth}
            onMonthChange={changeMonth}
            budgets={data.budgets}
            onBudgetChange={updateBudget}
          />
        )}

        {activeTab === 'What-if' && (
          <WhatIf
            budgets={data.budgets}
            scenario={scenario}
            onScenarioChange={setScenario}
          />
        )}

        {activeTab === 'History' && (
          <History
            budgets={data.budgets}
            selectedMonth={data.selectedMonth}
            onMonthSelect={openMonth}
          />
        )}

        <DataControls
          data={data}
          onImport={restoreBudget}
        />
      </main>
    </>
  )
}

export default App