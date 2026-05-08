import { create } from 'zustand'

const useStore = create((set, get) => ({
  theme: 'dark',
  setTheme: (theme) => {
    set({ theme })
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.api.setPreferences({ ...get().prefs, theme })
  },

  activeView: 'bible',
  activeNodeId: null,
  activeEpisodeId: null,
  activeCharacterId: null,
  activeDecisionId: null,
  activeQuestionId: null,
  expandedNodes: new Set(),

  setActiveView: (view) => set({ activeView: view }),
  setActiveNode: (id) => set({ activeNodeId: id, activeView: 'bible' }),
  setActiveEpisode: (id) => set({ activeEpisodeId: id, activeView: 'episodes' }),
  setActiveCharacter: (id) => set({ activeCharacterId: id, activeView: 'characters' }),
  setActiveDecision: (id) => set({ activeDecisionId: id, activeView: 'decisions' }),
  setActiveQuestion: (id) => set({ activeQuestionId: id, activeView: 'questions' }),

  toggleNode: (id) => set((state) => {
    const next = new Set(state.expandedNodes)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return { expandedNodes: next }
  }),

  expandNode: (id) => set((state) => {
    const next = new Set(state.expandedNodes)
    next.add(id)
    return { expandedNodes: next }
  }),

  nodeTree: [],
  setNodeTree: (tree) => set({ nodeTree: tree }),
  episodes: [],
  setEpisodes: (eps) => set({ episodes: eps }),
  characters: [],
  setCharacters: (chars) => set({ characters: chars }),
  decisions: [],
  setDecisions: (dec) => set({ decisions: dec }),
  questions: [],
  setQuestions: (qs) => set({ questions: qs }),

  searchOpen: false,
  settingsOpen: false,
  setSearchOpen: (v) => set({ searchOpen: v }),
  setSettingsOpen: (v) => set({ settingsOpen: v }),

  toasts: [],
  addToast: (message, type = 'info') => {
    const id = Date.now()
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }))
    setTimeout(() => set((state) => ({ toasts: state.toasts.filter(t => t.id !== id) })), 3500)
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter(t => t.id !== id) })),

  aiPanelOpen: false,
  aiPanelTab: 'qa',
  setAIPanelOpen: (v) => set({ aiPanelOpen: v }),
  setAIPanelTab: (tab) => set({ aiPanelTab: tab }),

  loading: false,
  setLoading: (v) => set({ loading: v }),

  needsApiKey: false,
  setNeedsApiKey: (v) => set({ needsApiKey: v }),

  hasUnsaved: false,
  setHasUnsaved: (v) => set({ hasUnsaved: v }),
}))

export default useStore
