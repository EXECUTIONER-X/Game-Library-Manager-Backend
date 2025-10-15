// index.js
import express from "express";
import cors from "cors";
import db from "../database.js"; // <- import SQLite database

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Get all games
app.get("/api/games", (req, res) => {
  const games = db.prepare("SELECT * FROM games").all();
  res.json(games);
});

// ✅ Add a new game
app.post("/api/games", (req, res) => {
  const { title, platform, genre, releaseDate, rating, status, notes } = req.body;
  const stmt = db.prepare(`
    INSERT INTO games (title, platform, genre, releaseDate, rating, status, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(title, platform, genre, releaseDate, rating, status, notes);
  const newGame = db.prepare("SELECT * FROM games WHERE id = ?").get(info.lastInsertRowid);
  res.json(newGame);
});

// ✅ Update existing game
app.put("/api/games/:id", (req, res) => {
  const gameId = parseInt(req.params.id);
  const { title, platform, genre, releaseDate, rating, status, notes } = req.body;

  const stmt = db.prepare(`
    UPDATE games SET title = ?, platform = ?, genre = ?, releaseDate = ?, rating = ?, status = ?, notes = ?
    WHERE id = ?
  `);
  const info = stmt.run(title, platform, genre, releaseDate, rating, status, notes, gameId);

  if (info.changes === 0) {
    return res.status(404).json({ message: "Game not found" });
  }

  const updatedGame = db.prepare("SELECT * FROM games WHERE id = ?").get(gameId);
  res.json(updatedGame);
});

// ✅ Delete game
app.delete("/api/games/:id", (req, res) => {
  const gameId = parseInt(req.params.id);
  const stmt = db.prepare("DELETE FROM games WHERE id = ?");
  const info = stmt.run(gameId);

  if (info.changes === 0) {
    return res.status(404).json({ message: "Game not found" });
  }

  res.json({ message: "Game deleted" });
});

// ✅ Run server
const PORT = 4000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
