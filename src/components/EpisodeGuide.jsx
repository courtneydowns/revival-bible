import React, { useEffect, useState, useRef, useCallback } from 'react'
import useStore from '../store'
import StatusBadge from './StatusBadge'

const SEASONS = [1, 2, 3]
const STATUS_OPTIONS = ['developing', 'draft', 'locked']

function EpisodeCard({ ep, active, onClick }) {
  const num = `E${String(ep.episode_number).padStart(2, '0')}`
  return (
    <div
      onClick={() => onClick(ep)}
      className={`p-3 rounded-lg border cursor-pointer transition-colors ${active
        ? 'border-[var(--accent)] bg-[var(--accent)]/10'
        : 'border-[var(--border)] hover:border-[var(--accent)]/40 hover:bg-[var(--bg-elevated)]'}`}>
      <div className="flex items-start justify-between gap-2 mb-1">
        <span className={`text-[10px] font-mono font-semibold flex-shrink-0 ${active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}>{num}</span>
        <StatusBadge status={ep.status} compact />
      </div>
      <p className={`text-xs font-medium leading-tight mb-1 ${active ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>{ep.title}</p>
      {ep.na_tradition && (
        <p className="text-[10px] text-[var(--text-muted)] italic line-clamp-1">{ep.na_tradition}</p>
      )}
    </div>
  )
}

export default function EpisodeGuide() {
  const { activeEpisodeId, setActiveEpisode } = useStore()
  const [season, setSeason] = useState(1)
  const [episodes, setEpisodes] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    window.api.getEpisodesBySeason(season).then(eps => {
      setEpisodes(eps)
      setLoading(false)
    })
  }, [season])

  const refreshCard = (updated) => {
    setEpisodes(prev => prev.map(e => e.id === updated.id ? { ...e, ...updated } : e))
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-col border-r border-[var(--border)] overflow-hidden" style={{ width: 260, minWidth: 260 }}>
        <div className="flex gap-1 px-3 pt-3 pb-2 border-b border-[var(--border)]">
          {SEASONS.map(s => (
            <button key={s} onClick={() => setSeason(s)}
              className={`flex-1 py-1.5 text-xs font-semibold rounded transition-colors ${season === s ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)]'}`}>
              S{s}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {loading ? (
            <p className="text-xs text-[var(--text-muted)] text-center py-4">Loading…</p>
          ) : episodes.map(ep => (
            <EpisodeCard key={ep.id} ep={ep} active={activeEpisodeId === ep.id} onClick={e => setActiveEpisode(e.id)} />
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {activeEpisodeId
          ? <EpisodeDetail episodeId={activeEpisodeId} onSave={refreshCard} />
          : (
            <div className="flex-1 h-full flex items-center justify-center text-[var(--text-muted)]">
              <div className="text-center">
                <div className="text-4xl mb-3 opacity-10">▶</div>
                <p className="text-sm">Select an episode</p>
              </div>
            </div>
          )}
      </div>
    </div>
  )
}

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

function EpisodeDetail({ episodeId, onSave }) {
  const [ep, setEp] = useState(null)
  const [loading, setLoading] = useState(false)
  const { setHasUnsaved } = useStore()

  useEffect(() => {
    if (!episodeId) return
    setLoading(true)
    window.api.getEpisode(episodeId).then(e => { setEp(e); setLoading(false) })
  }, [episodeId])

  const saveField = useCallback(async (field, value) => {
    if (!ep) return
    const updated = { ...ep, [field]: value }
    await window.api.updateEpisode(ep.id, { [field]: value })
    setEp(updated)
    onSave(updated)
    setHasUnsaved(false)
  }, [ep, onSave, setHasUnsaved])

  if (loading) return <div className="flex items-center justify-center h-full text-[var(--text-muted)] text-sm">Loading…</div>
  if (!ep) return null

  const num = `S${ep.season}E${String(ep.episode_number).padStart(2, '0')}`

  return (
    <div className="flex-1 overflow-y-auto h-full">
      <div className="max-w-2xl mx-auto px-8 py-8">
        <div className="flex items-start gap-3 mb-7">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-mono text-[var(--text-muted)] mb-1">{num}</p>
            <h1 className="text-xl font-semibold text-[var(--text-primary)] leading-tight">{ep.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={ep.status || 'developing'}
              onChange={e => saveField('status', e.target.value)}
              className="text-xs bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-secondary)] rounded px-2 py-1 focus:outline-none focus:border-[var(--accent)] cursor-pointer">
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-7 p-4 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border)]">
          <EditableField label="NA Tradition" value={ep.na_tradition} field="na_tradition" onSave={saveField} />
          <EditableField label="Dual Meaning" value={ep.dual_meaning} field="dual_meaning" onSave={saveField} />
        </div>

        <EditableField label="Thematic Core" value={ep.thematic_core} field="thematic_core" onSave={saveField} />
        <EditableField label="Arc Summary" value={ep.arc_summary} field="arc_summary" textarea onSave={saveField} />
        <EditableField label="Cold Open" value={ep.cold_open} field="cold_open" textarea onSave={saveField} />
        <EditableField label="Acts (JSON)" value={ep.acts} field="acts" textarea onSave={saveField} />
        <EditableField label="Rewatch Notes" value={ep.rewatch_notes} field="rewatch_notes" textarea onSave={saveField} />
      </div>
    </div>
  )
}
