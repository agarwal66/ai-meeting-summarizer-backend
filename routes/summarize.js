const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.post("/", async (req, res) => {
  try {
    const { text, prompt } = req.body;
    const finalPrompt = `${prompt}\n\nTranscript:\n${text}`;

    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: finalPrompt }],
      model: "llama-3.1-8b-instant",
    });

    res.json({ summary: response.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Summarization failed" });
  }
});

module.exports = router;
