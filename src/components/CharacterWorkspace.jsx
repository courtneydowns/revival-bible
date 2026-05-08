import React, { useEffect, useState, useRef, useCallback } from 'react'
import useStore from '../store'

const SEASON_COLORS = { 1: 'var(--status-developing)', 2: 'var(--accent)', 3: 'var(--status-locked)' }
const ROLE_OPTIONS = ['Series Regular', 'Recurring', 'Guest', 'Antagonist', 'Ensemble']
const STATUS_OPTIONS = ['Alive', 'Dead', 'Missing', 'Unknown']

function EditableField({ label, value, field, textarea, onSave }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value || '')
  const { setHasUnsaved } = useStore()
  const timer = useRef(null)

  useEffect(() => { setDraft(value || '') }, [value])

  const handleChange = (val) => {
    setDraft(val)
    setHasUnsaved(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => onSave(field, val), 800)
  }

  const commit = () => {
    if (timer.current) clearTimeout(timer.current)
    onSave(field, draft)
    setHasUnsaved(false)
    setEditing(false)
  }

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current)
    setDraft(value || '')
    setHasUnsaved(false)
    setEditing(false)
  }

  if (!editing) {
    return (
      <div className="mb-5 group">
        <div className="flex items-center gap-2 mb-1.5">
          <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">{label}</p>
          <button onClick={() => setEditing(true)}
            className="opacity-0 group-hover:opacity-100 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-opacity px-1">
            ✎
          </button>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">{draft || <span className="italic text-[var(--text-muted)]">—</span>}</p>
      </div>
    )
  }

  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-1.5">
        <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">{label}</p>
        <button onClick={commit} className="text-[11px] px-2 py-0.5 bg-[var(--accent)] text-white rounded hover:opacity-90 transition-opacity">Save</button>
        <button onClick={cancel} className="text-[11px] px-1.5 py-0.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] rounded transition-colors">Cancel</button>
      </div>
      {textarea ? (
        <textarea
          autoFocus
          className="w-full min-h-[100px] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] border border-[var(--accent)] rounded p-2.5 leading-relaxed resize-y focus:outline-none"
          value={draft}
          onChange={e => handleChange(e.target.value)}
        />
      ) : (
        <input
          autoFocus
          className="w-full bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] border border-[var(--accent)] rounded px-2.5 py-1.5 focus:outline-none"
          value={draft}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') cancel() }}
        />
      )}
    </div>
  )
}

function ArcBlock({ season, text, field, onSave }) {
  const color = SEASON_COLORS[season] || 'var(--text-muted)'
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(text || '')
  const { setHasUnsaved } = useStore()
  const timer = useRef(null)

  useEffect(() => { setDraft(text || '') }, [text])

  const handleChange = (val) => {
    setDraft(val)
    setHasUnsaved(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => onSave(field, val), 800)
  }

  const commit = () => {
    if (timer.current) clearTimeout(timer.current)
    onSave(field, draft)
    setHasUnsaved(false)
    setEditing(false)
  }

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current)
    setDraft(text || '')
    setHasUnsaved(false)
    setEditing(false)
  }

  return (
    <div className="mb-4 group">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{background:color}} />
        <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Season {season}</p>
        {!editing && (
          <button onClick={() => setEditing(true)}
            className="opacity-0 group-hover:opacity-100 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-opacity px-1">
            ✎
          </button>
        )}
        {editing && (
          <>
            <button onClick={commit} className="text-[11px] px-2 py-0.5 bg-[var(--accent)] text-white rounded hover:opacity-90 transition-opacity">Save</button>
            <button onClick={cancel} className="text-[11px] px-1.5 py-0.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] rounded transition-colors">Cancel</button>
          </>
        )}
      </div>
      {editing ? (
        <textarea
          autoFocus
          className="w-full min-h-[80px] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] border border-[var(--accent)] rounded p-2.5 leading-relaxed resize-y focus:outline-none ml-4"
          value={draft}
          onChange={e => handleChange(e.target.value)}
        />
      ) : (
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed pl-4 whitespace-pre-wrap">{draft || '—'}</p>
      )}
    </div>
  )
}

function CharacterDetail({ char, onSave }) {
  const saveField = useCallback(async (field, value) => {
    await window.api.updateCharacter(char.id, { [field]: value })
    onSave({ ...char, [field]: value })
  }, [char, onSave])

  return (
    <div className="flex-1 overflow-y-auto h-full">
      <div className="max-w-2xl mx-auto px-8 py-8">
        <div className="flex items-start gap-3 mb-7">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-semibold text-[var(--text-primary)] leading-tight mb-1">{char.name}</h1>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={char.role || 'Series Regular'}
                onChange={e => saveField('role', e.target.value)}
                className="text-xs bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-secondary)] rounded px-2 py-1 focus:outline-none focus:border-[var(--accent)] cursor-pointer">
                {ROLE_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <select
                value={char.status_at_open || 'Alive'}
                onChange={e => saveField('status_at_open', e.target.value)}
                className="text-xs bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-secondary)] rounded px-2 py-1 focus:outline-none focus:border-[var(--accent)] cursor-pointer">
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-7">
          <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Arc by Season</p>
          <ArcBlock season={1} text={char.arc_season_1} field="arc_season_1" onSave={saveField} />
          <ArcBlock season={2} text={char.arc_season_2} field="arc_season_2" onSave={saveField} />
          <ArcBlock season={3} text={char.arc_season_3} field="arc_season_3" onSave={saveField} />
        </div>

        <EditableField label="What They Carry" value={char.what_they_carry} field="what_they_carry" textarea onSave={saveField} />
        <EditableField label="What They Won't" value={char.what_they_wont} field="what_they_wont" textarea onSave={saveField} />
        <EditableField label="Voice Notes" value={char.voice_notes} field="voice_notes" textarea onSave={saveField} />
        <EditableField label="End State" value={char.end_state} field="end_state" textarea onSave={saveField} />
        <EditableField label="Notes" value={char.notes} field="notes" textarea onSave={saveField} />
      </div>
    </div>
  )
}

export default function CharacterWorkspace() {
  const { activeCharacterId, setActiveCharacter } = useStore()
  const [characters, setCharacters] = useState([])
  const [active, setActive] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => { window.api.getAllCharacters().then(setCharacters) }, [])

  useEffect(() => {
    if (!activeCharacterId) { setActive(null); return }
    setLoading(true)
    window.api.getCharacter(activeCharacterId).then(c => { setActive(c); setLoading(false) })
  }, [activeCharacterId])

  const handleSave = useCallback((updated) => {
    setActive(updated)
    setCharacters(prev => prev.map(c => c.id === updated.id ? { ...c, ...updated } : c))
  }, [])

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-col border-r border-[var(--border)] overflow-hidden" style={{width:220,minWidth:220}}>
        <div className="px-3 py-2.5 border-b border-[var(--border)]">
          <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Characters</p>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {characters.map(c => (
            <button key={c.id} onClick={() => setActiveCharacter(c.id)}
              className={"w-full text-left px-3 py-2.5 rounded transition-colors " + (activeCharacterId === c.id ? "bg-[var(--accent)] text-white" : "hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]")}>
              <p className={"text-xs font-semibold truncate " + (activeCharacterId === c.id ? "text-white" : "text-[var(--text-primary)]")}>{c.name}</p>
              <p className={"text-[10px] truncate mt-0.5 " + (activeCharacterId === c.id ? "text-white/70" : "text-[var(--text-muted)]")}>{c.role}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-full text-[var(--text-muted)] text-sm">Loading…</div>
        ) : active ? (
          <CharacterDetail char={active} onSave={handleSave} />
        ) : (
          <div className="flex items-center justify-center h-full text-[var(--text-muted)]">
            <div className="text-center">
              <div className="text-4xl mb-3 opacity-10">◎</div>
              <p className="text-sm">Select a character</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
