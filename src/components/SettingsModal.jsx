import React, { useState, useEffect } from 'react'
import useStore from '../store'

export default function SettingsModal() {
  const { settingsOpen, setSettingsOpen, theme, setTheme, addToast } = useStore()
  const [apiKey, setApiKey] = useState('')
  const [showKey, setShowKey] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (settingsOpen) window.api.getApiKey().then(k => setApiKey(k || ''))
  }, [settingsOpen])

  if (!settingsOpen) return null

  async function saveKey() {
    setSaving(true)
    try {
      await window.api.setApiKey(apiKey.trim())
      addToast('API key updated', 'success')
      setSettingsOpen(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40"
      onClick={() => setSettingsOpen(false)}>
      <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-lg w-full max-w-md shadow-xl"
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">Settings</h2>
          <button onClick={() => setSettingsOpen(false)}
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] text-lg leading-none">×</button>
        </div>
        <div className="px-5 py-5 space-y-6">
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">Appearance</label>
            <div className="flex gap-2">
              {['dark','light'].map(t => (
                <button key={t} onClick={() => setTheme(t)}
                  className={`flex-1 py-1.5 text-sm rounded border transition-colors ${theme === t ? 'bg-[var(--accent)] text-white border-[var(--accent)]' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)]'}`}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">Anthropic API Key</label>
            <div className="flex gap-2">
              <input type={showKey ? 'text' : 'password'} value={apiKey}
                onChange={e => setApiKey(e.target.value)} placeholder="sk-ant-..."
                className="flex-1 bg-[var(--bg-elevated)] border border-[var(--border)] rounded px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]" />
              <button type="button" onClick={() => setShowKey(!showKey)}
                className="px-2.5 text-xs text-[var(--text-muted)] border border-[var(--border)] rounded hover:border-[var(--accent)] bg-[var(--bg-elevated)]">
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
        </div>
        <div className="px-5 py-4 border-t border-[var(--border)] flex justify-end gap-2">
          <button onClick={() => setSettingsOpen(false)}
            className="px-4 py-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Cancel</button>
          <button onClick={saveKey} disabled={saving}
            className="px-4 py-1.5 text-sm bg-[var(--accent)] text-white rounded hover:bg-[var(--accent-hover)] disabled:opacity-40">
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}
