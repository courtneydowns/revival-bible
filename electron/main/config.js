'use strict'

const crypto = require('crypto')
const path = require('path')
const fs = require('fs')
const { app } = require('electron')

const ALGORITHM = 'aes-256-gcm'
const KEY_FILE = path.join(app.getPath('userData'), '.revival-key')

function getOrCreateKey() {
  if (fs.existsSync(KEY_FILE)) return fs.readFileSync(KEY_FILE)
  const key = crypto.randomBytes(32)
  fs.writeFileSync(KEY_FILE, key, { mode: 0o600 })
  return key
}

function encrypt(text) {
  const key = getOrCreateKey()
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv)
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return Buffer.concat([iv, tag, encrypted]).toString('base64')
}

function decrypt(data) {
  try {
    const key = getOrCreateKey()
    const buf = Buffer.from(data, 'base64')
    const iv = buf.subarray(0, 12)
    const tag = buf.subarray(12, 28)
    const encrypted = buf.subarray(28)
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv)
    decipher.setAuthTag(tag)
    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8')
  } catch { return null }
}

class Config {
  constructor(db) { this.db = db }

  get(key) {
    const row = this.db.prepare('SELECT value FROM config WHERE key = ?').get(key)
    if (!row) return null
    if (key === 'api_key') return decrypt(row.value)
    return row.value
  }

  set(key, value) {
    const stored = key === 'api_key' ? encrypt(value) : value
    this.db.prepare('INSERT OR REPLACE INTO config (key, value) VALUES (?, ?)').run(key, stored)
  }

  hasApiKey() {
    const k = this.get('api_key')
    return !!(k && k.length > 10)
  }

  getPreferences() {
    const raw = this.get('preferences')
    if (!raw) return { theme: 'dark' }
    try { return JSON.parse(raw) } catch { return { theme: 'dark' } }
  }

  setPreferences(prefs) {
    this.set('preferences', JSON.stringify(prefs))
  }
}

module.exports = { Config }
