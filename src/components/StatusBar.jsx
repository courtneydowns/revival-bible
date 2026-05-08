import React from 'react'
import useStore from '../store'

const labels = {
  bible: 'Bible', episodes: 'Episode Guide', characters: 'Characters',
  decisions: 'Decisions', questions: 'Questions Log', guide: 'Writing Guide'
}

export default function StatusBar() {
  const { activeView, loading } = useStore()
  return (
    <div className="flex items-center justify-between px-4 border-t border-[var(--border)] bg-[var(--bg-surface)]"
      style={{ height: 'var(--statusbar-height)', minHeight: 'var(--statusbar-height)' }}>
      <div className="flex items-center gap-3">
        <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{labels[activeView] || activeView}</span>
        {loading && <span className="text-[10px] text-[var(--accent)] animate-pulse">Saving…</span>}
      </div>
      <div className="text-[10px] text-[var(--text-muted)]">Revival — 3 Seasons · 24 Episodes · Hard Stop</div>
    </div>
  )
}
