import React, { useEffect, useState, useRef, useCallback } from 'react'
import useStore from '../store'
import StatusBadge from './StatusBadge'

function processInline(str) {
  return str
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+?)`/g, '<code class="inline-code">$1</code>')
}

function renderMarkdown(text) {
  if (!text || !text.trim()) return ''
  const lines = text.split('\n')
  const out = []
  let inList = false
  let inTable = false
  const flushList = () => { if (inList) { out.push('</ul>'); inList = false } }
  const flushTable = () => { if (inTable) { out.push('</tbody></table>'); inTable = false } }
  for (const line of lines) {
    if (line.startsWith('### ')) {
      flushList(); flushTable()
      out.push('<h3 class="md-h3">' + processInline(line.slice(4)) + '</h3>')
    } else if (line.startsWith('## ')) {
      flushList(); flushTable()
      out.push('<h2 class="md-h2">' + processInline(line.slice(3)) + '</h2>')
    } else if (line.startsWith('# ')) {
      flushList(); flushTable()
      out.push('<h1 class="md-h1">' + processInline(line.slice(2)) + '</h1>')
    } else if (line.startsWith('- ')) {
      flushTable()
      if (!inList) { out.push('<ul class="md-list">'); inList = true }
      out.push('<li>' + processInline(line.slice(2)) + '</li>')
    } else if (line.startsWith('|')) {
      flushList()
      if (/^\|[-|\s:]+\|$/.test(line)) continue
      if (!inTable) { out.push('<table class="md-table"><tbody>'); inTable = true }
      const cells = line.split('|').slice(1, -1)
      out.push('<tr>' + cells.map(c => '<td>' + processInline(c.trim()) + '</td>').join('') + '</tr>')
    } else if (line.trim() === '') {
      flushList(); flushTable()
      out.push('<div class="md-gap"></div>')
    } else {
      flushList(); flushTable()
      out.push('<p class="md-p">' + processInline(line) + '</p>')
    }
  }
  flushList(); flushTable()
  return out.join('')
}

function EpisodeRow({ ep, onClick }) {
  const num = 'S' + ep.season + 'E' + String(ep.episode_number).padStart(2, '0')
  return (
    <div onClick={() => onClick(ep)}
      className="flex items-start gap-3 px-3 py-2.5 rounded cursor-pointer hover:bg-[var(--bg-elevated)] transition-colors">
      <span className="text-[10px] font-mono text-[var(--text-muted)] mt-0.5 flex-shrink-0 w-10">{num}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[var(--text-primary)] truncate">{ep.title}</span>
          <StatusBadge status={ep.status} compact />
        </div>
        {ep.dual_meaning && (
          <p className="text-[11px] text-[var(--text-muted)] mt-0.5 line-clamp-1">{ep.dual_meaning}</p>
        )}
      </div>
    </div>
  )
}

export default function BibleSection() {
  const { activeNodeId, setActiveEpisode, setHasUnsaved } = useStore()
  const [node, setNode] = useState(null)
  const [loading, setLoading] = useState(false)
  const [seasonEps, setSeasonEps] = useState([])
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [preview, setPreview] = useState(false)
  const autosaveTimer = useRef(null)
  const nodeIdRef = useRef(null)

  useEffect(() => {
    if (!activeNodeId) return
    setLoading(true)
    setEditing(false)
    setPreview(false)
    nodeIdRef.current = activeNodeId
    window.api.getNode(activeNodeId).then(n => {
      setNode(n)
      setLoading(false)
      if (n && n.node_type === 'season') {
        const meta = typeof n.metadata === 'string' ? JSON.parse(n.metadata || '{}') : (n.metadata || {})
        const sNum = meta.season
        if (sNum) window.api.getEpisodesBySeason(sNum).then(eps => setSeasonEps(eps))
      } else {
        setSeasonEps([])
      }
    })
  }, [activeNodeId])

  const startEdit = () => {
    setDraft(node.content || '')
    setEditing(true)
    setPreview(false)
  }

  const cancelEdit = () => {
    setEditing(false)
    setPreview(false)
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current)
    setHasUnsaved(false)
  }

  const handleChange = useCallback((val) => {
    setDraft(val)
    setHasUnsaved(true)
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current)
    autosaveTimer.current = setTimeout(async () => {
      await window.api.saveContent(nodeIdRef.current, val)
      setNode(prev => prev ? { ...prev, content: val } : prev)
    }, 800)
  }, [setHasUnsaved])

  const saveVersion = async () => {
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current)
    await window.api.saveContent(activeNodeId, draft, true)
    setNode(prev => prev ? { ...prev, content: draft } : prev)
    setHasUnsaved(false)
    setEditing(false)
    setPreview(false)
  }

  if (!activeNodeId) {
    return (
      <div className="flex-1 flex items-center justify-center text-[var(--text-muted)]">
        <div className="text-center">
          <div className="text-4xl mb-3 opacity-10">◎</div>
          <p className="text-sm">Select a section from the navigation</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center text-[var(--text-muted)]">
        <p className="text-sm">Loading…</p>
      </div>
    )
  }

  if (!node) return null

  const isSeason = node.node_type === 'season'
  const html = renderMarkdown(editing && preview ? draft : (node.content || ''))

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-8 py-8">
        <div className="flex items-start gap-3 mb-6">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-semibold text-[var(--text-primary)] leading-tight">{node.title}</h1>
            {node.node_type && (
              <p className="text-[11px] text-[var(--text-muted)] mt-1 uppercase tracking-wider">{node.node_type}</p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {node.status && <StatusBadge status={node.status} />}
            {!editing && (
              <button onClick={startEdit}
                className="px-2 py-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded transition-colors"
                title="Edit">
                ✎
              </button>
            )}
            {editing && (
              <div className="flex items-center gap-1">
                <button onClick={() => setPreview(p => !p)}
                  className={`px-2 py-1 text-[11px] rounded transition-colors ${preview ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)]'}`}>
                  {preview ? 'Source' : 'Preview'}
                </button>
                <button onClick={saveVersion}
                  className="px-2.5 py-1 text-[11px] bg-[var(--accent)] text-white rounded hover:opacity-90 transition-opacity">
                  Save
                </button>
                <button onClick={cancelEdit}
                  className="px-2 py-1 text-[11px] text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] rounded transition-colors">
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {isSeason && seasonEps.length > 0 && (
          <div className="mb-8 border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="px-3 py-2 bg-[var(--bg-elevated)] border-b border-[var(--border)]">
              <span className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Episodes</span>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {seasonEps.map(ep => <EpisodeRow key={ep.id} ep={ep} onClick={setActiveEpisode} />)}
            </div>
          </div>
        )}

        {editing && !preview ? (
          <textarea
            className="w-full min-h-[60vh] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] border border-[var(--border)] rounded-lg p-4 font-mono leading-relaxed resize-y focus:outline-none focus:border-[var(--accent)]"
            value={draft}
            onChange={e => handleChange(e.target.value)}
            spellCheck={false}
          />
        ) : html ? (
          <div className="bible-content" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <p className="text-sm text-[var(--text-muted)] italic">No content yet.</p>
        )}
      </div>
    </div>
  )
}
