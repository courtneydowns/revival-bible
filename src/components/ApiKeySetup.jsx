import React, { useState } from 'react'
import useStore from '../store'

export default function ApiKeySetup() {
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { setNeedsApiKey, addToast } = useStore()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!key.trim()) return
    setLoading(true)
    setError('')
    try {
      await window.api.setApiKey(key.trim())
      setNeedsApiKey(false)
      addToast('API key saved', 'success')
    } catch {
      setError('Failed to save key. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-[var(--bg-base)] flex items-center justify-center z-50">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-[var(--text-primary)] mb-1">Revival</h1>
          <p className="text-[var(--text-secondary)] text-sm">Story Bible</p>
        </div>
        <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-lg p-6">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-1">Anthropic API Key</h2>
          <p className="text-xs text-[var(--text-muted)] mb-5 leading-relaxed">
            Required for AI features: Q&A, draft assist, consistency check, and brainstorm.
            Your key is stored encrypted on this machine.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="password" value={key} onChange={e => setKey(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full bg-[var(--bg-elevated)] border border-[var(--border)] rounded px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              autoFocus />
            {error && <p className="text-xs text-[var(--status-needed)]">{error}</p>}
            <button type="submit" disabled={loading || !key.trim()}
              className="w-full bg-[var(--accent)] text-white text-sm font-medium py-2 rounded hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-40">
              {loading ? 'Saving…' : 'Continue'}
            </button>
          </form>
        </div>
        <p className="text-xs text-[var(--text-muted)] mt-4 text-center">You can change this later in Settings</p>
      </div>
    </div>
  )
}
