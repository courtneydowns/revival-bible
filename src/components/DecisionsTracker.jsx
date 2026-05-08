import React, { useEffect, useState, useRef } from 'react'
import useStore from '../store'

const TIER_LABELS = {
  1: 'Foundational', 2: 'Arc', 3: 'Character', 4: 'Structural', 5: 'Pilot'
}
const TIER_COLORS = {
  1: '#e05252', 2: '#e09152', 3: '#c2c252', 4: '#52a7e0', 5: '#9b7fe8'
}
const STATUS_COLORS = {
  open: 'var(--text-muted)', decided: '#52c27a', locked: '#e09152'
}

function TierPill({ tier, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? TIER_COLORS[tier] || 'var(--accent)' : 'transparent',
        color: active ? '#fff' : 'var(--text-muted)',
        border: `1px solid ${active ? 'transparent' : 'var(--border)'}`,
        borderRadius: 6, padding: '2px 10px', fontSize: 12, cursor: 'pointer',
        transition: 'all 0.15s'
      }}
    >{tier === 0 ? 'All' : TIER_LABELS[tier] || `T${tier}`}</button>
  )
}

function StatusBadge({ status }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 600, letterSpacing: '0.04em',
      color: STATUS_COLORS[status] || 'var(--text-muted)',
      border: `1px solid ${STATUS_COLORS[status] || 'var(--border)'}`,
      borderRadius: 4, padding: '1px 6px', textTransform: 'uppercase'
    }}>{status}</span>
  )
}

export default function DecisionsTracker() {
  const { decisions, setDecisions, setActiveView, setActiveEpisode, setActiveCharacter, addToast } = useStore()
  const [selected, setSelected] = useState(null)
  const [tierFilter, setTierFilter] = useState(0)
  const [editing, setEditing] = useState({})
  const [unsaved, setUnsaved] = useState({})
  const debounceRefs = useRef({})

  useEffect(() => {
    window.api.getAllDecisions().then(rows => {
      setDecisions(rows)
      if (rows.length && !selected) setSelected(rows[0])
    })
  }, [])

  useEffect(() => {
    if (selected) {
      const fresh = decisions.find(d => d.id === selected.id)
      if (fresh) setSelected(fresh)
    }
  }, [decisions])

  const filtered = tierFilter === 0 ? decisions : decisions.filter(d => d.tier === tierFilter)

  function startEdit(field, value) {
    setEditing(e => ({ ...e, [field]: value }))
  }

  function handleChange(field, value) {
    setEditing(e => ({ ...e, [field]: value }))
    setUnsaved(u => ({ ...u, [field]: true }))
    clearTimeout(debounceRefs.current[field])
    debounceRefs.current[field] = setTimeout(() => autoSave(field, value), 800)
  }

  async function autoSave(field, value) {
    if (!selected) return
    await window.api.updateDecision(selected.id, { [field]: value })
    const rows = await window.api.getAllDecisions()
    setDecisions(rows)
    setUnsaved(u => ({ ...u, [field]: false }))
  }

  async function saveField(field) {
    clearTimeout(debounceRefs.current[field])
    const value = editing[field]
    if (value === undefined) return
    await window.api.updateDecision(selected.id, { [field]: value })
    const rows = await window.api.getAllDecisions()
    setDecisions(rows)
    setUnsaved(u => ({ ...u, [field]: false }))
    addToast('Saved', 'success')
  }

  function cancelField(field) {
    clearTimeout(debounceRefs.current[field])
    setEditing(e => { const n = { ...e }; delete n[field]; return n })
    setUnsaved(u => ({ ...u, [field]: false }))
  }

  async function handleLockToggle() {
    if (!selected) return
    if (selected.status === 'locked') {
      await window.api.unlockDecision(selected.id)
      addToast('Decision unlocked', 'info')
    } else {
      await window.api.lockDecision(selected.id)
      addToast('Decision locked', 'success')
    }
    const rows = await window.api.getAllDecisions()
    setDecisions(rows)
  }

  async function handleStatusChange(val) {
    if (!selected || selected.status === 'locked') return
    await window.api.updateDecision(selected.id, { status: val })
    const rows = await window.api.getAllDecisions()
    setDecisions(rows)
  }

  async function handleTierChange(val) {
    if (!selected || selected.status === 'locked') return
    await window.api.updateDecision(selected.id, { tier: parseInt(val) })
    const rows = await window.api.getAllDecisions()
    setDecisions(rows)
  }

  const isLocked = selected?.status === 'locked'
  const fieldVal = (field) => editing[field] !== undefined ? editing[field] : (selected?.[field] ?? '')

  const EDITABLE_FIELDS = [
    { key: 'title', label: 'Title', type: 'input' },
    { key: 'question', label: 'Question', type: 'textarea' },
    { key: 'why_first', label: 'Why Decide First', type: 'textarea' },
    { key: 'answer', label: 'Answer', type: 'textarea' },
    { key: 'blocks', label: 'Blocks', type: 'textarea' },
  ]

  return (
    <div className="flex flex-1 overflow-hidden" style={{ color: 'var(--text-base)' }}>
      {/* LIST */}
      <div style={{
        width: 280, minWidth: 220, borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        {/* Filter pills */}
        <div style={{ padding: '12px 12px 8px', borderBottom: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {[0,1,2,3,4,5].map(t => (
            <TierPill key={t} tier={t} active={tierFilter === t} onClick={() => setTierFilter(t)} />
          ))}
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {filtered.map(d => (
            <div
              key={d.id}
              onClick={() => { setSelected(d); setEditing({}); setUnsaved({}) }}
              style={{
                padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--border)',
                background: selected?.id === d.id ? 'var(--bg-elevated)' : 'transparent',
                borderLeft: selected?.id === d.id ? '2px solid var(--accent)' : '2px solid transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, color: TIER_COLORS[d.tier] || 'var(--text-muted)',
                  border: `1px solid ${TIER_COLORS[d.tier] || 'var(--border)'}`,
                  borderRadius: 4, padding: '1px 5px'
                }}>{TIER_LABELS[d.tier] || `T${d.tier}`}</span>
                <StatusBadge status={d.status} />
                {d.status === 'locked' && <span style={{ fontSize: 11 }}>🔒</span>}
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>{d.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAIL */}
      {selected ? (
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
          {/* Header row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            <select
              value={selected.tier}
              onChange={e => handleTierChange(e.target.value)}
              disabled={isLocked}
              style={{
                background: 'var(--bg-elevated)', color: TIER_COLORS[selected.tier] || 'var(--text-base)',
                border: '1px solid var(--border)', borderRadius: 6, padding: '3px 8px', fontSize: 12, fontWeight: 700
              }}
            >
              {[1,2,3,4,5].map(t => <option key={t} value={t}>{TIER_LABELS[t]}</option>)}
            </select>
            <select
              value={selected.status}
              onChange={e => handleStatusChange(e.target.value)}
              disabled={isLocked}
              style={{
                background: 'var(--bg-elevated)', color: STATUS_COLORS[selected.status] || 'var(--text-muted)',
                border: `1px solid ${STATUS_COLORS[selected.status] || 'var(--border)'}`,
                borderRadius: 6, padding: '3px 8px', fontSize: 12, fontWeight: 600
              }}
            >
              <option value="open">open</option>
              <option value="decided">decided</option>
              <option value="locked">locked</option>
            </select>
            <button
              onClick={handleLockToggle}
              style={{
                marginLeft: 'auto', background: isLocked ? '#e0524420' : 'var(--bg-elevated)',
                color: isLocked ? '#e05244' : 'var(--text-muted)',
                border: `1px solid ${isLocked ? '#e0524460' : 'var(--border)'}`,
                borderRadius: 6, padding: '4px 12px', fontSize: 12, cursor: 'pointer', fontWeight: 600
              }}
            >{isLocked ? '🔒 Unlock' : '🔓 Lock'}</button>
            {selected.locked_at && (
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                Locked {new Date(selected.locked_at * 1000).toLocaleDateString()}
              </span>
            )}
          </div>

          {/* Fields */}
          {EDITABLE_FIELDS.map(({ key, label, type }) => (
            <div key={key} style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 5 }}>
                {label}
                {unsaved[key] && <span style={{ marginLeft: 6, color: 'var(--accent)', fontSize: 10 }}>●</span>}
              </div>
              {isLocked ? (
                <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-base)', whiteSpace: 'pre-wrap' }}>{selected[key] || <span style={{ color: 'var(--text-muted)' }}>—</span>}</div>
              ) : type === 'input' ? (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <input
                    value={fieldVal(key)}
                    onFocus={() => startEdit(key, selected[key] || '')}
                    onChange={e => handleChange(key, e.target.value)}
                    style={{
                      flex: 1, background: 'var(--bg-elevated)', color: 'var(--text-base)',
                      border: '1px solid var(--border)', borderRadius: 6, padding: '6px 10px', fontSize: 14
                    }}
                  />
                  {unsaved[key] && <>
                    <button onClick={() => saveField(key)} style={{ fontSize: 12, padding: '4px 10px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 5, cursor: 'pointer' }}>Save</button>
                    <button onClick={() => cancelField(key)} style={{ fontSize: 12, padding: '4px 8px', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 5, cursor: 'pointer' }}>✕</button>
                  </>}
                </div>
              ) : (
                <div>
                  <textarea
                    value={fieldVal(key)}
                    onFocus={() => startEdit(key, selected[key] || '')}
                    onChange={e => handleChange(key, e.target.value)}
                    rows={key === 'answer' ? 6 : key === 'blocks' ? 3 : 4}
                    style={{
                      width: '100%', background: 'var(--bg-elevated)', color: 'var(--text-base)',
                      border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px',
                      fontSize: 14, lineHeight: 1.6, resize: 'vertical', boxSizing: 'border-box'
                    }}
                  />
                  {unsaved[key] && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                      <button onClick={() => saveField(key)} style={{ fontSize: 12, padding: '4px 10px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 5, cursor: 'pointer' }}>Save</button>
                      <button onClick={() => cancelField(key)} style={{ fontSize: 12, padding: '4px 8px', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 5, cursor: 'pointer' }}>✕</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center" style={{ color: 'var(--text-muted)' }}>
          <span style={{ fontSize: 13 }}>Select a decision</span>
        </div>
      )}
    </div>
  )
}
