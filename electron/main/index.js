'use strict'

const { app, BrowserWindow, ipcMain, shell } = require('electron')
const path = require('path')
const Database = require('better-sqlite3')
const { initSchema } = require('./schema')
const { Config } = require('./config')
const db_module = require('./db')

let mainWindow, db, config

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    backgroundColor: '#0f0f0f',
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    },
    show: false
  })

  const distPath = path.join(__dirname, '../../dist/index.html')
  mainWindow.loadFile(distPath)
  mainWindow.once('ready-to-show', () => mainWindow.show())
}

function initDatabase() {
  const userDataPath = app.getPath('userData')
  const dbPath = path.join(userDataPath, 'revival-bible.db')
  db = new Database(dbPath)
  initSchema(db)
  db_module.setDb(db)
  config = new Config(db)
  const nodeCount = db.prepare('SELECT COUNT(*) as c FROM nodes').get()
  if (nodeCount.c === 0) {
    const { seedDatabase } = require('./seed')
    seedDatabase(db)
    db_module.rebuildSearchIndex()
  }
}

app.whenReady().then(() => {
  initDatabase()
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// Config
ipcMain.handle('config:has-api-key', () => config.hasApiKey())
ipcMain.handle('config:get-preferences', () => config.getPreferences())
ipcMain.handle('config:set-preferences', (_, prefs) => config.setPreferences(prefs))
ipcMain.handle('config:set-api-key', (_, key) => { config.set('api_key', key); return true })
ipcMain.handle('config:get-api-key', () => config.get('api_key'))

// Nodes
ipcMain.handle('nodes:get-tree', () => db_module.getNodeTree())
ipcMain.handle('nodes:get', (_, id) => db_module.getNode(id))
ipcMain.handle('nodes:create', (_, data) => db_module.createNode(data))
ipcMain.handle('nodes:update', (_, id, data) => db_module.updateNode({ id, ...data }))
ipcMain.handle('nodes:delete', (_, id) => db_module.deleteNode(id))

// Content
ipcMain.handle('content:get', (_, nodeId) => db_module.getContent(nodeId))
ipcMain.handle('content:save', (_, nodeId, content) => {
  const version = db_module.saveContent(nodeId, content)
  db_module.rebuildSearchIndex()
  return version
})
ipcMain.handle('content:get-history', (_, nodeId) => db_module.getContentHistory(nodeId))

// Episodes
ipcMain.handle('episodes:get-all', () => db_module.getAllEpisodes())
ipcMain.handle('episodes:get-by-season', (_, season) => db_module.getEpisodesBySeason(season))
ipcMain.handle('episodes:get', (_, id) => db_module.getEpisode(id))
ipcMain.handle('episodes:update', (_, id, fields) => {
  db_module.updateEpisode(id, fields)
  db_module.rebuildSearchIndex()
})

// Characters
ipcMain.handle('characters:get-all', () => db_module.getAllCharacters())
ipcMain.handle('characters:get', (_, id) => db_module.getCharacter(id))
ipcMain.handle('characters:update', (_, id, fields) => {
  db_module.updateCharacter(id, fields)
  db_module.rebuildSearchIndex()
})

// Decisions
ipcMain.handle('decisions:get-all', () => db_module.getAllDecisions())
ipcMain.handle('decisions:update', (_, id, fields) => db_module.updateDecision(id, fields))
ipcMain.handle('decisions:lock', (_, id) => db_module.lockDecision(id))
ipcMain.handle('decisions:unlock', (_, id) => db_module.unlockDecision(id))

// Questions
ipcMain.handle('questions:get-all', () => db_module.getAllQuestions())
ipcMain.handle('questions:create', (_, data) => db_module.createQuestion(data))
ipcMain.handle('questions:update', (_, id, fields) => db_module.updateQuestion(id, fields))
ipcMain.handle('questions:delete', (_, id) => db_module.deleteQuestion(id))

// Search
ipcMain.handle('search:query', (_, query) => db_module.search(query))
ipcMain.handle('search:rebuild-index', () => db_module.rebuildSearchIndex())

// System
ipcMain.handle('shell:open-path', (_, p) => shell.openPath(p))
ipcMain.handle('window:open-popout', () => {
  const popout = new BrowserWindow({
    width: 440, height: 800, minWidth: 360,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: false
    }
  })
  popout.loadFile(path.join(__dirname, '../../dist/index.html'))
})
