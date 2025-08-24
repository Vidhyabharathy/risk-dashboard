import React from 'react'
import './Header.css'
import { useDarkMode } from '../DarkModeContext'

const Header = () => {

   const { darkMode, toggleDarkMode } = useDarkMode();
  return (
    <div className='dashboard-header'>
       <div className="header-content">
        <h1>Business Risk Posture Dashboard</h1>
        <div className="subtitle">Acme ABC Inc. - Real-time Cyber Risk Intelligence</div>

      </div>
       <button className="dark-mode-toggle" onClick={toggleDarkMode}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </div>
  )
}

export default Header
