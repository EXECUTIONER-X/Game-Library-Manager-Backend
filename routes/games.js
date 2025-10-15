const express = require("express");
const router = express.Router();

// Temporary in-memory "database"
let games = [
  {
    id: 1,
    title: "The Witcher 3: Wild Hunt",
    platform: "PC",
    genre: "RPG",
    releaseDate: "2015-05-19",
    rating: 9.8,
    status: "completed",
    notes: "One of the best open-world RPGs ever made."
  },
  {
    id: 2,
    title: "Halo: Combat Evolved",
    platform: "Xbox",
    genre: "FPS",
    releaseDate: "2001-11-15",
    rating: 9.2,
    status: "completed",
    notes: "Classic shooter that started it all."
  }
];

// GET all games
router.get("/", (req, res) => {
  res.json(games);
});

// POST new game
router.post("/", (req, res) => {
  const newGame = { id: Date.now(), ...req.body };
  games.push(newGame);
  res.status(201).json(newGame);
});

module.exports = router;
