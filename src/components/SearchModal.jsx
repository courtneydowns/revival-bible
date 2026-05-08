import React, { useState, useEffect, useRef, useCallback } from 'react'
import useStore from '../store'

const TYPE_LABELS = {
  node:      { label: 'Bible',     color: '#6366f1' },
  episode:   { label: 'Episode',   color: '#0ea5e9' },
  character: { label: 'Character', color: '#10b981' },
}

export default function SearchModal() {
  const { setSearchOpen, setActiveView, setActiveNodeId, setActiveEpisodeId, setActiveCharacterId } = useStore()
  const [query, setQuery]     = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [cursor, setCursor]   = useState(0)
  const inputRef  = useRef(null)
  const listRef   = useRef(null)
  const timerRef  = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const runSearch = useCallback(async (q) => {
    if (q.length < 2) { setResults([]); setLoading(false); return }
    setLoading(true)
    try {
      const rows = await window.api.search(q)
      setResults(rows || [])
      setCursor(0)
    } catch { setResults([]) }
    setLoading(false)
  }, [])

  useEffect(() => {
    clearTimeout(timerRef.current)
    if (query.length < 2) { setResults([]); return }
    timerRef.current = setTimeout(() => runSearch(query), 300)
    return () => clearTimeout(timerRef.current)
  }, [query, runSearch])

  const navigate = useCallback((row) => {
    setSearchOpen(false)
    if (row.entity_type === 'node') {
      setActiveView('bible')
      setActiveNodeId(String(row.entity_id))
    } else if (row.entity_type === 'episode') {
      setActiveView('episodes')
      setActiveEpisodeId(row.entity_id)
    } else if (row.entity_type === 'character') {
      setActiveView('characters')
      setActiveCharacterId(row.entity_id)
    }
  }, [setSearchOpen, setActiveView, setActiveNodeId, setActiveEpisodeId, setActiveCharacterId])

  const onKey = (e) => {
    if (e.key === 'Escape') { setSearchOpen(false); return }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor(c => Math.min(c + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor(c => Math.max(c - 1, 0))
    } else if (e.key === 'Enter' && results[cursor]) {
      navigate(results[cursor])
    }
  }

  useEffect(() => {
    const el = listRef.current?.children[cursor]
    el?.scrollIntoView({ block: 'nearest' })
  }, [cursor])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24"
      style={{ background: 'rgba(0,0,0,0.55)' }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) setSearchOpen(false) }}
    >
      <div
        className="w-full max-w-xl rounded-xl overflow-hidden shadow-2xl"
        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search bible, episodes, characters…"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--text-primary)' }}
          />
          {loading && (
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>…</span>
          )}
          <kbd
            className="text-xs px-1.5 py-0.5 rounded"
            style={{ background: 'var(--bg-surface)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
          >
            Esc
          </kbd>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <ul ref={listRef} className="max-h-80 overflow-y-auto py-1">
            {results.map((row, i) => {
              const meta = TYPE_LABELS[row.entity_type] || { label: row.entity_type, color: '#888' }
              return (
                <li
                  key={`${row.entity_type}-${row.entity_id}`}
                  onMouseDown={() => navigate(row)}
                  onMouseEnter={() => setCursor(i)}
                  className="flex flex-col gap-0.5 px-4 py-2.5 cursor-pointer"
                  style={{ background: i === cursor ? 'var(--bg-surface)' : 'transparent' }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wide"
                      style={{ background: meta.color + '22', color: meta.color }}
                    >
                      {meta.label}
                    </span>
                    <span className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                      {row.title}
                    </span>
                  </div>
                  {row.excerpt && (
                    <p
                      className="text-xs leading-relaxed line-clamp-2"
                      style={{ color: 'var(--text-muted)' }}
                      dangerouslySetInnerHTML={{ __html: row.excerpt }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        )}

        {/* Empty state */}
        {query.length >= 2 && !loading && results.length === 0 && (
          <div className="px-4 py-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            No results for "{query}"
          </div>
        )}

        {/* Hint */}
        <div
          className="flex items-center justify-end gap-4 px-4 py-2 text-xs"
          style={{ color: 'var(--text-muted)', borderTop: results.length > 0 || query.length >= 2 ? '1px solid var(--border)' : 'none' }}
        >
          <span>↑↓ navigate</span>
          <span>↵ open</span>
        </div>
      </div>
    </div>
  )
}
