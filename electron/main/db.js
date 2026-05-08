'use strict'

const { randomUUID } = require('crypto')
let db

function setDb(database) { db = database; db.prepare("UPDATE questions SET urgency = 'pinned' WHERE question LIKE 'MASTER UNLOCKING%' AND urgency != 'pinned'").run() }

function getNodeTree() {
  const nodes = db.prepare(`
    SELECT n.*, nc.content
    FROM nodes n
    LEFT JOIN (
      SELECT node_id, content FROM node_content
      WHERE (node_id, version) IN (
        SELECT node_id, MAX(version) FROM node_content GROUP BY node_id
      )
    ) nc ON nc.node_id = n.id
    ORDER BY n.position ASC
  `).all()
  return buildTree(nodes)
}

function buildTree(flat) {
  const map = {}
  const roots = []
  for (const n of flat) { n.children = []; map[n.id] = n }
  for (const n of flat) {
    if (n.parent_id && map[n.parent_id]) map[n.parent_id].children.push(n)
    else if (!n.parent_id) roots.push(n)
  }
  return roots
}

function getNode(id) {
  const node = db.prepare('SELECT * FROM nodes WHERE id = ?').get(id)
  if (!node) return null
  const content = db.prepare(`SELECT content, version FROM node_content WHERE node_id = ? ORDER BY version DESC LIMIT 1`).get(id)
  node.content = content ? content.content : ''
  node.version = content ? content.version : 0
  return node
}

function createNode({ parent_id, title, node_type, position, status, metadata }) {
  const id = randomUUID()
  const now = Math.floor(Date.now() / 1000)
  db.prepare(`INSERT INTO nodes (id, parent_id, title, node_type, position, status, metadata, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(id, parent_id || null, title, node_type, position || 0, status || 'developing', JSON.stringify(metadata || {}), now, now)
  return id
}

function updateNode({ id, title, status, metadata, position }) {
  const now = Math.floor(Date.now() / 1000)
  const updates = []
  const params = []
  if (title !== undefined) { updates.push('title = ?'); params.push(title) }
  if (status !== undefined) { updates.push('status = ?'); params.push(status) }
  if (metadata !== undefined) { updates.push('metadata = ?'); params.push(JSON.stringify(metadata)) }
  if (position !== undefined) { updates.push('position = ?'); params.push(position) }
  updates.push('updated_at = ?'); params.push(now); params.push(id)
  db.prepare(`UPDATE nodes SET ${updates.join(', ')} WHERE id = ?`).run(...params)
}

function deleteNode(id) { db.prepare('DELETE FROM nodes WHERE id = ?').run(id) }

function getContent(nodeId) {
  return db.prepare(`SELECT content, version FROM node_content WHERE node_id = ? ORDER BY version DESC LIMIT 1`).get(nodeId)
}

function saveContent(nodeId, content) {
  const existing = db.prepare('SELECT MAX(version) as v FROM node_content WHERE node_id = ?').get(nodeId)
  const version = (existing && existing.v) ? existing.v + 1 : 1
  const id = randomUUID()
  const now = Math.floor(Date.now() / 1000)
  db.prepare(`INSERT INTO node_content (id, node_id, content, version, created_at) VALUES (?, ?, ?, ?, ?)`).run(id, nodeId, content, version, now)
  db.prepare('UPDATE nodes SET updated_at = ? WHERE id = ?').run(now, nodeId)
  return version
}

function getContentHistory(nodeId) {
  return db.prepare(`SELECT version, created_at, substr(content, 1, 100) as preview FROM node_content WHERE node_id = ? ORDER BY version DESC`).all(nodeId)
}

function getAllEpisodes() { return db.prepare('SELECT * FROM episodes ORDER BY season, episode_number').all() }
function getEpisodesBySeason(season) { return db.prepare('SELECT * FROM episodes WHERE season = ? ORDER BY episode_number').all(season) }
function getEpisode(id) { return db.prepare('SELECT * FROM episodes WHERE id = ?').get(id) }

function updateEpisode(id, fields) {
  const allowed = ['title','na_tradition','dual_meaning','arc_summary','thematic_core','cold_open','acts','rewatch_notes','status']
  const updates = []; const params = []
  for (const key of allowed) {
    if (fields[key] !== undefined) { updates.push(`${key} = ?`); params.push(key === 'acts' ? JSON.stringify(fields[key]) : fields[key]) }
  }
  if (!updates.length) return
  const now = Math.floor(Date.now() / 1000)
  updates.push('updated_at = ?'); params.push(now); params.push(id)
  db.prepare(`UPDATE episodes SET ${updates.join(', ')} WHERE id = ?`).run(...params)
}

function getAllCharacters() { return db.prepare('SELECT * FROM characters ORDER BY position').all() }
function getCharacter(id) { return db.prepare('SELECT * FROM characters WHERE id = ?').get(id) }

function updateCharacter(id, fields) {
  const allowed = ['name','role','status_at_open','arc_season_1','arc_season_2','arc_season_3','what_they_carry','what_they_wont','voice_notes','end_state','notes','position']
  const updates = []; const params = []
  for (const key of allowed) {
    if (fields[key] !== undefined) { updates.push(`${key} = ?`); params.push(fields[key]) }
  }
  if (!updates.length) return
  const now = Math.floor(Date.now() / 1000)
  updates.push('updated_at = ?'); params.push(now); params.push(id)
  db.prepare(`UPDATE characters SET ${updates.join(', ')} WHERE id = ?`).run(...params)
}

function getAllDecisions() { return db.prepare('SELECT * FROM decisions ORDER BY tier, id').all() }

function updateDecision(id, fields) {
  const allowed = ['title','question','why_first','answer','status','blocks','tier']
  const updates = []; const params = []
  for (const key of allowed) {
    if (fields[key] !== undefined) { updates.push(`${key} = ?`); params.push(fields[key]) }
  }
  if (!updates.length) return
  const now = Math.floor(Date.now() / 1000)
  updates.push('updated_at = ?'); params.push(now); params.push(id)
  db.prepare(`UPDATE decisions SET ${updates.join(', ')} WHERE id = ?`).run(...params)
}

function lockDecision(id) {
  const now = Math.floor(Date.now() / 1000)
  db.prepare("UPDATE decisions SET status = 'locked', locked_at = ?, updated_at = ? WHERE id = ?").run(now, now, id)
}

function unlockDecision(id) {
  const now = Math.floor(Date.now() / 1000)
  db.prepare("UPDATE decisions SET status = 'open', locked_at = NULL, updated_at = ? WHERE id = ?").run(now, id)
}

function getAllQuestions() { return db.prepare('SELECT * FROM questions ORDER BY urgency, created_at').all() }

function createQuestion({ question, urgency, context }) {
  const id = randomUUID()
  const now = Math.floor(Date.now() / 1000)
  db.prepare(`INSERT INTO questions (id, question, urgency, status, context, created_at, updated_at) VALUES (?, ?, ?, 'open', ?, ?, ?)`).run(id, question, urgency || 'tier3', context || '', now, now)
  return id
}

function updateQuestion(id, fields) {
  const allowed = ['question','urgency','status','answer','context']
  const updates = []; const params = []
  for (const key of allowed) {
    if (fields[key] !== undefined) { updates.push(`${key} = ?`); params.push(fields[key]) }
  }
  if (!updates.length) return
  const now = Math.floor(Date.now() / 1000)
  updates.push('updated_at = ?'); params.push(now); params.push(id)
  db.prepare(`UPDATE questions SET ${updates.join(', ')} WHERE id = ?`).run(...params)
}

function deleteQuestion(id) { db.prepare('DELETE FROM questions WHERE id = ?').run(id) }

function createAISession({ session_type, context_type, context_id }) {
  const id = randomUUID()
  const now = Math.floor(Date.now() / 1000)
  db.prepare(`INSERT INTO ai_sessions (id, session_type, context_type, context_id, messages, created_at) VALUES (?, ?, ?, ?, '[]', ?)`).run(id, session_type, context_type || null, context_id || null, now)
  return id
}

function updateAISession(id, { messages, result }) {
  const updates = []; const params = []
  if (messages !== undefined) { updates.push('messages = ?'); params.push(JSON.stringify(messages)) }
  if (result !== undefined) { updates.push('result = ?'); params.push(result) }
  if (!updates.length) return
  params.push(id)
  db.prepare(`UPDATE ai_sessions SET ${updates.join(', ')} WHERE id = ?`).run(...params)
}

function rebuildSearchIndex() {
  db.prepare('DELETE FROM search_index').run()
  const nodes = db.prepare(`
    SELECT n.id, n.title, nc.content FROM nodes n
    LEFT JOIN (
      SELECT node_id, content FROM node_content
      WHERE (node_id, version) IN (SELECT node_id, MAX(version) FROM node_content GROUP BY node_id)
    ) nc ON nc.node_id = n.id
  `).all()
  const ins = db.prepare("INSERT INTO search_index (entity_type, entity_id, title, content) VALUES ('node', ?, ?, ?)")
  for (const n of nodes) ins.run(n.id, n.title, n.content || '')
  const eps = db.prepare('SELECT * FROM episodes').all()
  const insEp = db.prepare("INSERT INTO search_index (entity_type, entity_id, title, content) VALUES ('episode', ?, ?, ?)")
  for (const e of eps) {
    const content = [e.na_tradition, e.dual_meaning, e.arc_summary, e.thematic_core, e.cold_open, e.rewatch_notes].join('\n')
    insEp.run(e.id, `S${e.season}E${e.episode_number}: ${e.title}`, content)
  }
  const chars = db.prepare('SELECT * FROM characters').all()
  const insC = db.prepare("INSERT INTO search_index (entity_type, entity_id, title, content) VALUES ('character', ?, ?, ?)")
  for (const c of chars) {
    const content = [c.role, c.arc_season_1, c.arc_season_2, c.arc_season_3, c.what_they_carry, c.notes].join('\n')
    insC.run(c.id, c.name, content)
  }
}

function search(query) {
  if (!query || query.trim().length < 2) return []
  return db.prepare(`
    SELECT entity_type, entity_id, title,
           snippet(search_index, 3, '<mark>', '</mark>', '...', 25) as excerpt
    FROM search_index WHERE search_index MATCH ?
    ORDER BY rank LIMIT 40
  `).all(query.trim() + '*')
}

module.exports = {
  setDb,
  getNodeTree, getNode, createNode, updateNode, deleteNode,
  getContent, saveContent, getContentHistory,
  getAllEpisodes, getEpisodesBySeason, getEpisode, updateEpisode,
  getAllCharacters, getCharacter, updateCharacter,
  getAllDecisions, updateDecision, lockDecision, unlockDecision,
  getAllQuestions, createQuestion, updateQuestion, deleteQuestion,
  createAISession, updateAISession,
  rebuildSearchIndex, search
}
