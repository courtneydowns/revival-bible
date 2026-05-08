import React from 'react'

const config = {
  locked:      { label: 'LOCKED',      dot: 'bg-[var(--status-locked)]',      text: 'text-[var(--status-locked)]' },
  developing:  { label: 'DEVELOPING',  dot: 'bg-[var(--status-developing)]',  text: 'text-[var(--status-developing)]' },
  provisional: { label: 'PROVISIONAL', dot: 'bg-[var(--status-provisional)]', text: 'text-[var(--status-provisional)]' },
  needed:      { label: 'NEEDED',      dot: 'bg-[var(--status-needed)]',      text: 'text-[var(--status-needed)]' },
}

export default function StatusBadge({ status, compact = false }) {
  const c = config[status] || config.developing
  if (compact) return <span className={`inline-block w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} title={c.label} />
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  )
}
