import { Waves } from 'lucide-react'
import './Navbar.css'

// available navigation tabs
const tabs = ['Budget', 'What-if', 'History'] as const

/**
 * Represents the available navigation tabs
 */
type Tab = (typeof tabs)[number]

/**
 * Defines the properties required by the Navbar component
 */
interface NavbarProps {
  /** Currently selected tab */
  activeTab: Tab

  /** Callback used to update the selected tab */
  onTabChange: (tab: Tab) => void
}

/**
 * Displays the application logo and navigation tabs
 *
 * @param props - Navigation properties
 * @param props.activeTab - Currently selected tab
 * @param props.onTabChange - Callback triggered when a tab is selected
 * @returns The navigation bar component
 */
function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* app logo */}
        <div className="navbar-logo">
          <div className="logo-icon">
            <Waves size={22} />
          </div>
          <span>balance.</span>
        </div>

        {/* navigation tabs */}
        <nav className="navbar-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => onTabChange(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

      </div>
    </header>
  )
}

export default Navbar