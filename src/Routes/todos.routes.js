const express = require("express");
const fs = require("fs");
const router = express.Router();

// Helpers
function readDB() {
  const data = fs.readFileSync("db.json", "utf-8");
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
}

// GET all todos
router.get("/", (req, res) => {
  const db = readDB();
  res.json(db.todos);
});

// POST todo
router.post("/", (req, res) => {
  const db = readDB();

  const newTodo = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };

  db.todos.push(newTodo);
  writeDB(db);

  res.json({ message: "Todo added", todo: newTodo });
});

// DELETE todo
router.delete("/:id", (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);

  db.todos = db.todos.filter(t => t.id !== id);
  writeDB(db);

  res.json({ message: "Todo deleted" });
});

module.exports = router;
