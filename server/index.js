import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { profile, projects } from "./profile.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 5000;
const MESSAGES = path.join(__dirname, "data", "messages.json");
const DIST = path.join(__dirname, "..", "client", "dist");

const app = express();
app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/api/profile", (_req, res) => res.json(profile));
app.get("/api/projects", (_req, res) => res.json(projects));

// --- GitHub: son güncellenen repolar (10 dk önbellek) ---
let cache = { at: 0, data: [] };
app.get("/api/repos", async (_req, res) => {
  if (Date.now() - cache.at < 10 * 60 * 1000 && cache.data.length) return res.json(cache.data);
  try {
    const headers = { "User-Agent": "portfolio", Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const r = await fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`,
      { headers }
    );
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    const data = (await r.json())
      .filter((x) => !x.fork)
      .slice(0, 8)
      .map((x) => ({
        name: x.name,
        description: x.description,
        url: x.html_url,
        homepage: x.homepage,
        language: x.language,
        stars: x.stargazers_count,
        pushedAt: x.pushed_at,
      }));
    cache = { at: Date.now(), data };
    res.json(data);
  } catch (e) {
    res.status(502).json({ error: "GitHub şu an yanıt vermiyor." });
  }
});

// --- İletişim formu ---
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}
const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

app.post("/api/contact", (req, res) => {
  const { name = "", email = "", message = "", website = "" } = req.body || {};
  if (website) return res.json({ ok: true }); // bot tuzağı
  if (limited(req.ip)) return res.status(429).json({ error: "Çok fazla mesaj gönderdin. Bir saat sonra tekrar dene." });
  const errors = {};
  if (name.trim().length < 2) errors.name = "Adını yaz.";
  if (!emailOk(email.trim())) errors.email = "Geçerli bir e-posta adresi yaz.";
  if (message.trim().length < 10) errors.message = "Mesaj en az 10 karakter olmalı.";
  if (Object.keys(errors).length) return res.status(400).json({ error: "Formu kontrol et.", errors });

  const list = fs.existsSync(MESSAGES) ? JSON.parse(fs.readFileSync(MESSAGES, "utf8") || "[]") : [];
  list.push({
    id: Date.now(),
    name: name.trim().slice(0, 100),
    email: email.trim().slice(0, 200),
    message: message.trim().slice(0, 4000),
    at: new Date().toISOString(),
  });
  fs.writeFileSync(MESSAGES, JSON.stringify(list, null, 2));
  res.json({ ok: true });
});

app.get("/api/messages", (req, res) => {
  if (!process.env.ADMIN_TOKEN || req.get("x-admin-token") !== process.env.ADMIN_TOKEN)
    return res.status(401).json({ error: "Yetkisiz" });
  res.json(fs.existsSync(MESSAGES) ? JSON.parse(fs.readFileSync(MESSAGES, "utf8") || "[]") : []);
});

// --- Üretimde derlenmiş siteyi sun ---
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST));
  app.get("*", (_req, res) => res.sendFile(path.join(DIST, "index.html")));
}

app.listen(PORT, () => console.log(`API hazır: http://localhost:${PORT}`));
