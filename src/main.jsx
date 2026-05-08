import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppShell from './components/AppShell'
import useStore from './store'

function App() {
  const { setTheme, setNeedsApiKey } = useStore()
  useEffect(() => {
    async function init() {
      const prefs = await window.api.getPreferences()
      const theme = prefs?.theme || 'dark'
      setTheme(theme)
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const hasKey = await window.api.hasApiKey()
      setNeedsApiKey(!hasKey)
    }
    init()
  }, [])
  return <AppShell />
}

createRoot(document.getElementById('root')).render(<App />)
