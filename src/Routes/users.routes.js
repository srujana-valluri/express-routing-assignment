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

// GET all users
router.get("/", (req, res) => {
  const db = readDB();
  res.json(db.users);
});

// POST user
router.post("/", (req, res) => {
  const db = readDB();

  const newUser = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email
  };

  db.users.push(newUser);
  writeDB(db);

  res.json({ message: "User added", user: newUser });
});

// PUT user
router.put("/:id", (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);

  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  db.users[index].name = req.body.name;
  db.users[index].email = req.body.email;

  writeDB(db);
  res.json({ message: "User updated", user: db.users[index] });
});

// DELETE user
router.delete("/:id", (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);

  db.users = db.users.filter(u => u.id !== id);
  writeDB(db);

  res.json({ message: "User deleted" });
});

module.exports = router;
