import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express()

// To get all todo
app.get('/', (req, res) => {
  res.send(JSON.stringify({success: true, message: "Server is up and running."}));
})
// To create a new todo
app.post('/', (req, res) => {
  res.send(JSON.stringify({success: true, message: "Server is up and running."}));
})
// To update a todo
app.put('/', (req, res) => {
  res.send(JSON.stringify({success: true, message: "Server is up and running."}));
})
// To delete a todo
app.delete('/', (req, res) => {
  res.send(JSON.stringify({success: true, message: "Server is up and running."}));
})
