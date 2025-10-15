// backend/database.js
import Database from "better-sqlite3";

const db = new Database("games.db"); // creates games.db file if not exist

// Create the table if it doesn't exist
db.prepare(`
  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    platform TEXT,
    genre TEXT,
    releaseDate TEXT,
    rating REAL,
    status TEXT,
    notes TEXT
  )
`).run();

export default db;
