const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("API Running");
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello World" });
});

app.get("/time", (req, res) => {
  const currentTime = new Date().toLocaleString();
  res.json({ time: currentTime });
});

app.get("/random", (req, res) => {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  res.json({ random: randomNumber });
});

app.get("/greet/:name", (req, res) => {
  const name = req.params.name;
  res.json({ message: `Hello, ${name}!` });
});

app.use((req, res) => {
  res.status(404).json({ error: "404 Not Found" });
});

app.listen(3000, () => {
  console.log("Express server running on http://localhost:3000");
});
