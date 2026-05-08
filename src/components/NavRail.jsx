import React, { useEffect } from 'react'
import useStore from '../store'
import StatusBadge from './StatusBadge'

const NAV_ITEMS = [
  { id: 'episodes',   label: 'Episode Guide',         icon: '▶' },
  { id: 'characters', label: 'Characters',             icon: '◉' },
  { id: 'decisions',  label: 'Pre-Writing Decisions',  icon: '◆' },
  { id: 'questions',  label: 'Questions Log',          icon: '?' },
  { id: 'guide',      label: 'Writing Guide',          icon: '⊕' },
]

function countNeeded(nodes) {
  let n = 0
  for (const node of nodes) {
    if (node.status === 'needed') n++
    if (node.children?.length) n += countNeeded(node.children)
  }
  return n
}

function TreeNode({ node, depth = 0 }) {
  const { activeNodeId, setActiveNode, expandedNodes, toggleNode } = useStore()
  const hasChildren = node.children?.length > 0
  const isExpanded = expandedNodes.has(node.id)
  const isActive = activeNodeId === node.id

  return (
    <div>
      <div
        className={`flex items-center gap-1.5 px-2 py-1 cursor-pointer group transition-colors rounded mx-1 ${isActive ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]'}`}
        style={{ paddingLeft: `${8 + depth * 14}px` }}
        onClick={() => {
          if (hasChildren) toggleNode(node.id)
          if (node.node_type !== 'part') setActiveNode(node.id)
          else if (!hasChildren) setActiveNode(node.id)
        }}>
        {hasChildren
          ? <span className={`text-[10px] transition-transform flex-shrink-0 ${isExpanded ? 'rotate-90' : ''} ${isActive ? 'text-white' : 'text-[var(--text-muted)]'}`}>▶</span>
          : <span className="w-3 flex-shrink-0" />}
        <span className={`text-xs truncate flex-1 min-w-0 ${node.node_type === 'part' ? 'font-semibold' : 'font-normal'} ${isActive ? 'text-white' : ''}`}>
          {node.title}
        </span>
        {node.status && <span className="flex-shrink-0"><StatusBadge status={node.status} compact /></span>}
      </div>
      {hasChildren && isExpanded && (
        <div>{node.children.map(child => <TreeNode key={child.id} node={child} depth={depth + 1} />)}</div>
      )}
    </div>
  )
}

export default function NavRail() {
  const { activeView, setActiveView, nodeTree, setNodeTree, decisions, setDecisions, questions, setQuestions } = useStore()

  useEffect(() => {
    async function load() {
      const [tree, decs, qs] = await Promise.all([
        window.api.getNodeTree(),
        window.api.getAllDecisions(),
        window.api.getAllQuestions(),
      ])
      setNodeTree(tree)
      setDecisions(decs)
      setQuestions(qs)
    }
    load()
  }, [])

  const openDecisions = decisions.filter(d => d.status === 'open' && !d.answer).length
  const openQuestions = questions.filter(q => q.status === 'open').length
  const neededCount = countNeeded(nodeTree)

  return (
    <div className="flex flex-col bg-[var(--bg-surface)] border-r border-[var(--border)] overflow-hidden"
      style={{ width: 'var(--nav-width)', minWidth: 'var(--nav-width)' }}>
      <div className="px-2 pt-3 pb-2 space-y-0.5">
        {NAV_ITEMS.map(item => {
          const badge = item.id === 'decisions' ? openDecisions : item.id === 'questions' ? openQuestions : 0
          return (
            <button key={item.id} onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${activeView === item.id ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'}`}>
              <span className="text-[11px] opacity-60">{item.icon}</span>
              <span className="font-medium flex-1 text-left">{item.label}</span>
              {badge > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${activeView === item.id ? 'bg-white/20 text-white' : 'bg-[var(--status-needed)] text-white'}`}>
                  {badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="border-t border-[var(--border)] mx-3 my-1" />
      <div className="px-3 py-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Bible</span>
        {neededCount > 0 && <span className="text-[10px] text-[var(--status-needed)]">{neededCount} needed</span>}
      </div>
      <div className="flex-1 overflow-y-auto pb-4">
        {nodeTree.map(node => <TreeNode key={node.id} node={node} depth={0} />)}
      </div>
    </div>
  )
}
