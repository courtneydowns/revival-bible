'use strict'

const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  hasApiKey: () => ipcRenderer.invoke('config:has-api-key'),
  getPreferences: () => ipcRenderer.invoke('config:get-preferences'),
  setPreferences: (prefs) => ipcRenderer.invoke('config:set-preferences', prefs),
  setApiKey: (key) => ipcRenderer.invoke('config:set-api-key', key),
  getApiKey: () => ipcRenderer.invoke('config:get-api-key'),

  getNodeTree: () => ipcRenderer.invoke('nodes:get-tree'),
  getNode: (id) => ipcRenderer.invoke('nodes:get', id),
  createNode: (data) => ipcRenderer.invoke('nodes:create', data),
  updateNode: (id, data) => ipcRenderer.invoke('nodes:update', id, data),
  deleteNode: (id) => ipcRenderer.invoke('nodes:delete', id),

  getContent: (nodeId) => ipcRenderer.invoke('content:get', nodeId),
  saveContent: (nodeId, content) => ipcRenderer.invoke('content:save', nodeId, content),
  getContentHistory: (nodeId) => ipcRenderer.invoke('content:get-history', nodeId),

  getAllEpisodes: () => ipcRenderer.invoke('episodes:get-all'),
  getEpisodesBySeason: (season) => ipcRenderer.invoke('episodes:get-by-season', season),
  getEpisode: (id) => ipcRenderer.invoke('episodes:get', id),
  updateEpisode: (id, fields) => ipcRenderer.invoke('episodes:update', id, fields),

  getAllCharacters: () => ipcRenderer.invoke('characters:get-all'),
  getCharacter: (id) => ipcRenderer.invoke('characters:get', id),
  updateCharacter: (id, fields) => ipcRenderer.invoke('characters:update', id, fields),

  getAllDecisions: () => ipcRenderer.invoke('decisions:get-all'),
  updateDecision: (id, fields) => ipcRenderer.invoke('decisions:update', id, fields),
  lockDecision: (id) => ipcRenderer.invoke('decisions:lock', id),
  unlockDecision: (id) => ipcRenderer.invoke('decisions:unlock', id),

  getAllQuestions: () => ipcRenderer.invoke('questions:get-all'),
  createQuestion: (data) => ipcRenderer.invoke('questions:create', data),
  updateQuestion: (id, fields) => ipcRenderer.invoke('questions:update', id, fields),
  deleteQuestion: (id) => ipcRenderer.invoke('questions:delete', id),

  search: (query) => ipcRenderer.invoke('search:query', query),
  rebuildSearchIndex: () => ipcRenderer.invoke('search:rebuild-index'),

  openPath: (p) => ipcRenderer.invoke('shell:open-path', p),
  openPopout: () => ipcRenderer.invoke('window:open-popout'),
})
