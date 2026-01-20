const express = require("express");

const usersRoutes = require("./Routes/users.routes");
const todosRoutes = require("./Routes/todos.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

// Routes
app.use("/users", usersRoutes);
app.use("/todos", todosRoutes);

// Start server
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
