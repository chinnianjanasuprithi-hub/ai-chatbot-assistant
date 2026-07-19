const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "AI Chatbot Backend is Running!",
  });
});

// Chat Route
app.post("/chat", (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        reply: "Please send a message.",
      });
    }

    const msg = message.toLowerCase();

    let reply = "";

    if (msg.includes("hello")) {
      reply = "Hello! Nice to meet you.";
    } else if (msg.includes("hi")) {
      reply = "Hi! How are you?";
    } else if (msg.includes("react")) {
      reply = "React is a JavaScript library for building user interfaces.";
    } else if (msg.includes("node")) {
      reply = "Node.js is a JavaScript runtime environment.";
    } else if (msg.includes("java")) {
      reply = "Java is an Object-Oriented Programming Language.";
    } else if (msg.includes("python")) {
      reply =
        "Python is widely used for AI, Machine Learning, Data Science, and Web Development.";
    } else {
      reply =
        "Sorry, I don't understand. I'll soon be connected to a real AI.";
    }

    res.json({
      reply,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      reply: "Internal Server Error",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});