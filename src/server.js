import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT;
// Base API
app.get("/", (req, res) => {
  res.send({ success: true, message: "Server is up and running." });
});

// To create a new todo
app.post("/post/todos", (req, res) => {
    const newTodo = req.body;

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
