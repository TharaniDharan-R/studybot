const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;

app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "You are a friendly study assistant. Explain concepts step by step using simple language and examples. Help with any subject.",
          },
          ...messages,
        ],
        max_tokens: 1000,
      }),
    });

    const data = await response.json();
    if (data.error) return res.status(400).json({ error: data.error.message });

    const reply = data.choices?.[0]?.message?.content || "Sorry, I could not get a response.";
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

app.listen(5000, () => {
  console.log("✅ Study Bot server running on http://localhost:5000");
  console.log("🔑 Groq API Key loaded:", GROQ_API_KEY ? "Yes ✅" : "No ❌");
});