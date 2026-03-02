const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || messages.length === 0) {
      return res.status(400).json({ error: "No messages provided" });
    }

    const lastMessage = messages[messages.length - 1].content;

    const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_KEY}`,
        {
          contents: [
            {
              parts: [{ text: lastMessage }]
            }
          ]
        }
      );

    const aiText =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response";

    res.json({
      role: "assistant",
      content: aiText
    });

  } catch (error) {
    console.error("Gemini REST Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Gemini request failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});