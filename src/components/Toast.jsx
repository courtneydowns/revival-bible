import React from 'react'
import useStore from '../store'

const icons = { info: '●', success: '✓', error: '✕', warning: '⚠' }
const colors = {
  info:    'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border)]',
  success: 'bg-[var(--bg-elevated)] text-[var(--status-locked)] border-[var(--status-locked)]',
  error:   'bg-[var(--bg-elevated)] text-[var(--status-needed)] border-[var(--status-needed)]',
  warning: 'bg-[var(--bg-elevated)] text-[var(--status-provisional)] border-[var(--status-provisional)]',
}

export default function Toast() {
  const { toasts, removeToast } = useStore()
  if (!toasts.length) return null
  return (
    <div className="fixed bottom-8 right-6 flex flex-col gap-2 z-50 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded border text-sm font-medium shadow-lg pointer-events-auto max-w-sm ${colors[t.type] || colors.info}`}
          onClick={() => removeToast(t.id)}>
          <span className="text-xs opacity-70">{icons[t.type] || icons.info}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}
