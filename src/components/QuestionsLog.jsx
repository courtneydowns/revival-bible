import React, { useEffect, useState, useRef } from 'react'
import useStore from '../store'

const URGENCY_CONFIG = {
  pinned: { label: 'Pinned', dot: '#e8c97f', border: '#e8c97f60' },
  tier1:  { label: 'High',   dot: '#e05252', border: '#e0525260' },
  tier2:  { label: 'Medium', dot: '#e09152', border: '#e0915260' },
  tier3:  { label: 'Low',    dot: '#52c27a', border: '#52c27a60' },
}
const STATUS_COLORS = {
  open: 'var(--text-muted)', answered: '#52c27a', deferred: '#e09152'
}

function UrgencyDot({ urgency }) {
  const cfg = URGENCY_CONFIG[urgency] || URGENCY_CONFIG.tier3
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.dot, display: 'inline-block', flexShrink: 0 }} />
      <span style={{ fontSize: 11, color: cfg.dot, fontWeight: 600 }}>{cfg.label}</span>
    </span>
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

export default function QuestionsLog() {
  const { questions, setQuestions, addToast } = useStore()
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState({})
  const [unsaved, setUnsaved] = useState({})
  const [showNewForm, setShowNewForm] = useState(false)
  const [newQ, setNewQ] = useState({ question: '', urgency: 'tier2', context: '' })
  const debounceRefs = useRef({})

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const rows = await window.api.getAllQuestions()
    setQuestions(rows)
    if (rows.length && !selected) {
      const pinned = rows.find(r => r.urgency === 'pinned')
      setSelected(pinned || rows[0])
    }
  }

  useEffect(() => {
    if (selected) {
      const fresh = questions.find(q => q.id === selected.id)
      if (fresh) setSelected(fresh)
    }
  }, [questions])

  const pinned = questions.filter(q => q.urgency === 'pinned')
  const rest = questions.filter(q => q.urgency !== 'pinned')
  const urgencyOrder = { tier1: 0, tier2: 1, tier3: 2 }
  const sorted = [...rest].sort((a, b) => (urgencyOrder[a.urgency] ?? 9) - (urgencyOrder[b.urgency] ?? 9))

  function applyFilter(list) {
    if (filter === 'all') return list
    if (filter === 'pinned') return list.filter(q => q.urgency === 'pinned')
    return list.filter(q => q.urgency === filter)
  }

  const displayPinned = filter === 'all' || filter === 'pinned' ? pinned : []
  const displayRest = filter === 'pinned' ? [] : applyFilter(sorted)

  function selectQ(q) {
    setSelected(q); setEditing({}); setUnsaved({})
  }

  function handleChange(field, value) {
    setEditing(e => ({ ...e, [field]: value }))
    setUnsaved(u => ({ ...u, [field]: true }))
    clearTimeout(debounceRefs.current[field])
    debounceRefs.current[field] = setTimeout(() => autoSave(field, value), 800)
  }

  async function autoSave(field, value) {
    if (!selected) return
    await window.api.updateQuestion(selected.id, { [field]: value })
    const rows = await window.api.getAllQuestions()
    setQuestions(rows)
    setUnsaved(u => ({ ...u, [field]: false }))
  }

  async function saveField(field) {
    clearTimeout(debounceRefs.current[field])
    const value = editing[field]
    if (value === undefined) return
    await window.api.updateQuestion(selected.id, { [field]: value })
    const rows = await window.api.getAllQuestions()
    setQuestions(rows)
    setUnsaved(u => ({ ...u, [field]: false }))
    addToast('Saved', 'success')
  }

  function cancelField(field) {
    clearTimeout(debounceRefs.current[field])
    setEditing(e => { const n = { ...e }; delete n[field]; return n })
    setUnsaved(u => ({ ...u, [field]: false }))
  }

  async function handleDelete() {
    if (!selected) return
    if (!window.confirm('Delete this question?')) return
    await window.api.deleteQuestion(selected.id)
    const rows = await window.api.getAllQuestions()
    setQuestions(rows)
    setSelected(rows[0] || null)
    addToast('Question deleted', 'info')
  }

  async function handleCreateQuestion() {
    if (!newQ.question.trim()) return
    await window.api.createQuestion(newQ)
    const rows = await window.api.getAllQuestions()
    setQuestions(rows)
    setNewQ({ question: '', urgency: 'tier2', context: '' })
    setShowNewForm(false)
    addToast('Question added', 'success')
  }

  const fieldVal = (field) => editing[field] !== undefined ? editing[field] : (selected?.[field] ?? '')

  function ListRow({ q }) {
    return (
      <div
        onClick={() => selectQ(q)}
        style={{
          padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--border)',
          background: selected?.id === q.id ? 'var(--bg-elevated)' : 'transparent',
          borderLeft: selected?.id === q.id ? '2px solid var(--accent)' : '2px solid transparent',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <UrgencyDot urgency={q.urgency} />
          <StatusBadge status={q.status} />
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.4, color: 'var(--text-base)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          {q.question}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 overflow-hidden" style={{ color: 'var(--text-base)' }}>
      {/* LIST */}
      <div style={{ width: 300, minWidth: 240, borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Filter + New */}
        <div style={{ padding: '10px 12px 8px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Questions</span>
            <button
              onClick={() => setShowNewForm(v => !v)}
              style={{ fontSize: 12, padding: '3px 10px', background: showNewForm ? 'var(--accent)' : 'var(--bg-elevated)', color: showNewForm ? '#fff' : 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 5, cursor: 'pointer' }}
            >+ New</button>
          </div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {['all','pinned','tier1','tier2','tier3'].map(f => {
              const labels = { all: 'All', pinned: 'Pinned', tier1: 'High', tier2: 'Medium', tier3: 'Low' }
              const dots = { pinned: '#e8c97f', tier1: '#e05252', tier2: '#e09152', tier3: '#52c27a' }
              const active = filter === f
              return (
                <button key={f} onClick={() => setFilter(f)} style={{
                  fontSize: 11, padding: '2px 8px', borderRadius: 5, cursor: 'pointer',
                  background: active ? (dots[f] || 'var(--accent)') : 'transparent',
                  color: active ? '#fff' : 'var(--text-muted)',
                  border: `1px solid ${active ? 'transparent' : 'var(--border)'}`,
                }}>{labels[f]}</button>
              )
            })}
          </div>
        </div>

        {/* New question form */}
        {showNewForm && (
          <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
            <textarea
              placeholder="Question..."
              value={newQ.question}
              onChange={e => setNewQ(q => ({ ...q, question: e.target.value }))}
              rows={3}
              style={{ width: '100%', background: 'var(--bg-base)', color: 'var(--text-base)', border: '1px solid var(--border)', borderRadius: 5, padding: '6px 8px', fontSize: 13, resize: 'none', boxSizing: 'border-box', marginBottom: 6 }}
            />
            <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              <select value={newQ.urgency} onChange={e => setNewQ(q => ({ ...q, urgency: e.target.value }))}
                style={{ flex: 1, background: 'var(--bg-base)', color: 'var(--text-base)', border: '1px solid var(--border)', borderRadius: 5, padding: '4px 6px', fontSize: 12 }}>
                <option value="tier1">High</option>
                <option value="tier2">Medium</option>
                <option value="tier3">Low</option>
              </select>
            </div>
            <textarea
              placeholder="Context (optional)..."
              value={newQ.context}
              onChange={e => setNewQ(q => ({ ...q, context: e.target.value }))}
              rows={2}
              style={{ width: '100%', background: 'var(--bg-base)', color: 'var(--text-base)', border: '1px solid var(--border)', borderRadius: 5, padding: '6px 8px', fontSize: 12, resize: 'none', boxSizing: 'border-box', marginBottom: 6 }}
            />
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={handleCreateQuestion} style={{ flex: 1, fontSize: 12, padding: '4px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 5, cursor: 'pointer' }}>Add</button>
              <button onClick={() => setShowNewForm(false)} style={{ fontSize: 12, padding: '4px 8px', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 5, cursor: 'pointer' }}>✕</button>
            </div>
          </div>
        )}

        <div style={{ overflowY: 'auto', flex: 1 }}>
          {/* Pinned section */}
          {displayPinned.length > 0 && (
            <>
              <div style={{ padding: '6px 14px 4px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: '#e8c97f', textTransform: 'uppercase', background: 'var(--bg-elevated)' }}>★ Pinned</div>
              {displayPinned.map(q => <ListRow key={q.id} q={q} />)}
              {displayRest.length > 0 && <div style={{ height: 1, background: 'var(--border)', margin: '0' }} />}
            </>
          )}
          {displayRest.map(q => <ListRow key={q.id} q={q} />)}
        </div>
      </div>

      {/* DETAIL */}
      {selected ? (
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            <UrgencyDot urgency={selected.urgency} />
            {selected.urgency !== 'pinned' && (
              <select
                value={selected.urgency}
                onChange={async e => {
                  await window.api.updateQuestion(selected.id, { urgency: e.target.value })
                  const rows = await window.api.getAllQuestions()
                  setQuestions(rows)
                }}
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-base)', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 8px', fontSize: 12 }}
              >
                <option value="tier1">High</option>
                <option value="tier2">Medium</option>
                <option value="tier3">Low</option>
              </select>
            )}
            <select
              value={selected.status}
              onChange={async e => {
                await window.api.updateQuestion(selected.id, { status: e.target.value })
                const rows = await window.api.getAllQuestions()
                setQuestions(rows)
              }}
              style={{ background: 'var(--bg-elevated)', color: STATUS_COLORS[selected.status] || 'var(--text-muted)', border: `1px solid ${STATUS_COLORS[selected.status] || 'var(--border)'}`, borderRadius: 6, padding: '3px 8px', fontSize: 12, fontWeight: 600 }}
            >
              <option value="open">open</option>
              <option value="answered">answered</option>
              <option value="deferred">deferred</option>
            </select>
            {selected.urgency !== 'pinned' && (
              <button onClick={handleDelete} style={{ marginLeft: 'auto', fontSize: 12, padding: '4px 10px', background: 'transparent', color: '#e05252', border: '1px solid #e0525260', borderRadius: 5, cursor: 'pointer' }}>Delete</button>
            )}
          </div>

          {/* Question field */}
          {[
            { key: 'question', label: 'Question', rows: 4 },
            { key: 'context', label: 'Context', rows: 3 },
            { key: 'answer', label: 'Answer', rows: 6 },
          ].map(({ key, label, rows }) => (
            <div key={key} style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 5 }}>
                {label}
                {unsaved[key] && <span style={{ marginLeft: 6, color: 'var(--accent)', fontSize: 10 }}>●</span>}
              </div>
              <textarea
                value={fieldVal(key)}
                onFocus={() => setEditing(e => ({ ...e, [key]: selected[key] || '' }))}
                onChange={e => handleChange(key, e.target.value)}
                rows={rows}
                style={{ width: '100%', background: 'var(--bg-elevated)', color: 'var(--text-base)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px', fontSize: 14, lineHeight: 1.6, resize: 'vertical', boxSizing: 'border-box' }}
              />
              {unsaved[key] && (
                <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                  <button onClick={() => saveField(key)} style={{ fontSize: 12, padding: '4px 10px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 5, cursor: 'pointer' }}>Save</button>
                  <button onClick={() => cancelField(key)} style={{ fontSize: 12, padding: '4px 8px', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 5, cursor: 'pointer' }}>✕</button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center" style={{ color: 'var(--text-muted)' }}>
          <span style={{ fontSize: 13 }}>Select a question</span>
        </div>
      )}
    </div>
  )
}
