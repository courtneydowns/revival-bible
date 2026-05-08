import React from 'react'
import useStore from '../store'

export default function TopBar() {
  const { theme, setTheme, setSearchOpen, setSettingsOpen, aiPanelOpen, setAIPanelOpen, hasUnsaved } = useStore()
  return (
    <div className="titlebar-drag flex items-center justify-between px-4 border-b border-[var(--border)] bg-[var(--bg-surface)]"
      style={{ height: 'var(--topbar-height)', minHeight: 'var(--topbar-height)' }}>
      <div className="flex items-center gap-3 no-drag" style={{ paddingLeft: '72px' }}>
        <span className="text-xs font-semibold text-[var(--accent)] tracking-widest uppercase">Revival</span>
        <span className="text-[var(--border)]">·</span>
        <span className="text-xs text-[var(--text-muted)]">Story Bible v3.0</span>
        {hasUnsaved && (
          <span style={{width:6,height:6,borderRadius:'50%',background:'var(--accent)',display:'inline-block',flexShrink:0}} title="Unsaved changes" />
        )}
      </div>
      <div className="no-drag flex items-center gap-1">
        <button onClick={() => setSearchOpen(true)}
          className="px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded transition-colors">
          Search
        </button>
        <button onClick={() => setAIPanelOpen(!aiPanelOpen)}
          className={`px-2.5 py-1 text-xs rounded transition-colors ${aiPanelOpen ? 'text-[var(--accent)] bg-[var(--accent-muted)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'}`}>
          AI
        </button>
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded transition-colors">
          {theme === 'dark' ? '☀' : '◑'}
        </button>
        <button onClick={() => setSettingsOpen(true)}
          className="px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded transition-colors">
          ⚙
        </button>
      </div>
    </div>
  )
}
