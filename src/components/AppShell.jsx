import React from 'react'
import useStore from '../store'
import TopBar from './TopBar'
import NavRail from './NavRail'
import StatusBar from './StatusBar'
import Toast from './Toast'
import ApiKeySetup from './ApiKeySetup'
import SettingsModal from './SettingsModal'
import BibleSection from './BibleSection'
import EpisodeGuide from './EpisodeGuide'
import CharacterWorkspace from './CharacterWorkspace'
import WritingGuide from './WritingGuide'
import DecisionsTracker from './DecisionsTracker'
import QuestionsLog from './QuestionsLog'
import SearchModal from './SearchModal'

function PlaceholderView({ label, sub }) {
  return (
    <div className="flex-1 flex items-center justify-center text-[var(--text-muted)]">
      <div className="text-center">
        <div className="text-4xl mb-3 opacity-20">◉</div>
        <p className="text-sm font-medium">{label}</p>
        {sub && <p className="text-xs mt-1 opacity-60">{sub}</p>}
      </div>
    </div>
  )
}

export default function AppShell() {
  const { activeView, needsApiKey, settingsOpen, searchOpen, setSearchOpen } = useStore()

  React.useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [setSearchOpen])
  if (needsApiKey) return <ApiKeySetup />

  const views = {
    bible:      <BibleSection />,
    episodes:   <EpisodeGuide />,
    characters: <CharacterWorkspace />,
    decisions:  <DecisionsTracker />,
    questions:  <QuestionsLog />,
    guide:      <WritingGuide />,
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[var(--bg-base)]">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <NavRail />
        <main className="flex-1 flex overflow-hidden">
          {views[activeView] || views.bible}
        </main>
      </div>
      <StatusBar />
      {settingsOpen && <SettingsModal />}
      {searchOpen && <SearchModal />}
      <Toast />
    </div>
  )
}
