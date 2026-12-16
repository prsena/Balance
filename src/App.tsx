import { useState } from 'react'
import Navbar from './components/Navbar'
import Budget from './pages/Budget'
import WhatIf from './pages/WhatIf'
import History from './pages/History'
import './App.css'

/**
 * Manages application navigation and renders the selected page
 */
function App() {
  // keeps track of the selected tab
  const [activeTab, setActiveTab] =
    useState<'Budget' | 'What-if' | 'History'>('Budget')

  return (
    <>
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="page-container">
        {/* render the selected page */}
        {activeTab === 'Budget' && <Budget />}
        {activeTab === 'What-if' && <WhatIf />}
        {activeTab === 'History' && <History />}
      </main>
    </>
  )
}

export default App