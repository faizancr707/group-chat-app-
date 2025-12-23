const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const FILE = path.join(__dirname, "messages.json");

// create messages file if not exists
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify([]));
}

// LOGIN PAGE
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// CHAT PAGE
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "chat.html"));
});

// GET MESSAGES (API)
app.get("/messages", (req, res) => {
  const messages = JSON.parse(fs.readFileSync(FILE));
  res.json(messages);
});

// SEND MESSAGE
app.post("/send", (req, res) => {
  const { username, message } = req.body;

  const messages = JSON.parse(fs.readFileSync(FILE));
  messages.push({ username, message });

  fs.writeFileSync(FILE, JSON.stringify(messages, null, 2));
  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
