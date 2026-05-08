"use strict"

function initSchema(db) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS nodes (
      id          TEXT PRIMARY KEY,
      parent_id   TEXT REFERENCES nodes(id) ON DELETE CASCADE,
      title       TEXT NOT NULL,
      node_type   TEXT NOT NULL,
      position    INTEGER NOT NULL DEFAULT 0,
      status      TEXT NOT NULL DEFAULT "developing",
      metadata    TEXT NOT NULL DEFAULT "{}",
      created_at  INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at  INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS node_content (
      id          TEXT PRIMARY KEY,
      node_id     TEXT NOT NULL REFERENCES nodes(id) ON DELETE CASCADE,
      content     TEXT NOT NULL DEFAULT "",
      version     INTEGER NOT NULL DEFAULT 1,
      created_at  INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE INDEX IF NOT EXISTS idx_node_content_node_id ON node_content(node_id);

    CREATE TABLE IF NOT EXISTS episodes (
      id              TEXT PRIMARY KEY,
      season          INTEGER NOT NULL,
      episode_number  INTEGER NOT NULL,
      title           TEXT NOT NULL DEFAULT "",
      na_tradition    TEXT NOT NULL DEFAULT "",
      dual_meaning    TEXT NOT NULL DEFAULT "",
      arc_summary     TEXT NOT NULL DEFAULT "",
      thematic_core   TEXT NOT NULL DEFAULT "",
      cold_open       TEXT NOT NULL DEFAULT "",
      acts            TEXT NOT NULL DEFAULT "[]",
      rewatch_notes   TEXT NOT NULL DEFAULT "",
      status          TEXT NOT NULL DEFAULT "developing",
      created_at      INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at      INTEGER NOT NULL DEFAULT (unixepoch()),
      UNIQUE(season, episode_number)
    );

    CREATE TABLE IF NOT EXISTS characters (
      id              TEXT PRIMARY KEY,
      name            TEXT NOT NULL,
      role            TEXT NOT NULL DEFAULT "",
      status_at_open  TEXT NOT NULL DEFAULT "",
      arc_season_1    TEXT NOT NULL DEFAULT "",
      arc_season_2    TEXT NOT NULL DEFAULT "",
      arc_season_3    TEXT NOT NULL DEFAULT "",
      what_they_carry TEXT NOT NULL DEFAULT "",
      what_they_wont  TEXT NOT NULL DEFAULT "",
      voice_notes     TEXT NOT NULL DEFAULT "",
      end_state       TEXT NOT NULL DEFAULT "",
      notes           TEXT NOT NULL DEFAULT "",
      position        INTEGER NOT NULL DEFAULT 0,
      created_at      INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at      INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS decisions (
      id            TEXT PRIMARY KEY,
      tier          INTEGER NOT NULL,
      title         TEXT NOT NULL,
      question      TEXT NOT NULL DEFAULT "",
      why_first     TEXT NOT NULL DEFAULT "",
      answer        TEXT NOT NULL DEFAULT "",
      status        TEXT NOT NULL DEFAULT "open",
      blocks        TEXT NOT NULL DEFAULT "",
      locked_at     INTEGER,
      created_at    INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at    INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS questions (
      id          TEXT PRIMARY KEY,
      question    TEXT NOT NULL,
      urgency     TEXT NOT NULL DEFAULT "tier3",
      status      TEXT NOT NULL DEFAULT "open",
      answer      TEXT NOT NULL DEFAULT "",
      context     TEXT NOT NULL DEFAULT "",
      created_at  INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at  INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS ai_sessions (
      id            TEXT PRIMARY KEY,
      session_type  TEXT NOT NULL,
      context_type  TEXT,
      context_id    TEXT,
      messages      TEXT NOT NULL DEFAULT "[]",
      result        TEXT NOT NULL DEFAULT "",
      created_at    INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS search_index USING fts5(
      entity_type,
      entity_id UNINDEXED,
      title,
      content,
      tokenize = "porter ascii"
    );

    CREATE TABLE IF NOT EXISTS exports (
      id          TEXT PRIMARY KEY,
      format      TEXT NOT NULL,
      scope       TEXT NOT NULL,
      scope_id    TEXT,
      path        TEXT NOT NULL DEFAULT "",
      created_at  INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS config (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `)
}

module.exports = { initSchema }
