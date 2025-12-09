import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.OMDB_API_KEY;
const BASE = "https://www.omdbapi.com/";

if (!API_KEY) {
  console.error("OMDB_API_KEY not set in .env");
  process.exit(1);
}

app.use(cors());
app.use(express.json());

// Simple health check
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Search endpoint: /api/search?q=batman&page=1
app.get("/api/search", async (req, res) => {
  const q = req.query.q;
  const page = req.query.page || 1;
  if (!q) return res.status(400).json({ error: "Missing query parameter 'q'" });

  const url = `${BASE}?apikey=${API_KEY}&s=${encodeURIComponent(q)}&page=${page}&type=movie`;
  try {
    const r = await fetch(url);
    const json = await r.json();
    res.json(json);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


app.get("/api/movie/:id", async (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ error: "Missing movie id" });

  const url = `${BASE}?apikey=${API_KEY}&i=${encodeURIComponent(id)}&plot=full`;
  try {
    const r = await fetch(url);
    const json = await r.json();
    res.json(json);
  } catch (err) {
    console.error("Movie details error:", err);
    res.status(500).json({ error: "Server error" });
  }
});



app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
