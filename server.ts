import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";

const db = new Database("templates.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS templates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    steps TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get("/api/templates", (req, res) => {
    const templates = db.prepare("SELECT * FROM templates ORDER BY created_at DESC").all();
    res.json(templates.map((t: any) => ({ ...t, steps: JSON.parse(t.steps) })));
  });

  app.post("/api/templates", (req, res) => {
    try {
      const { name, steps } = req.body;
      if (!name || !steps) {
        return res.status(400).json({ error: "Name and steps are required" });
      }
      const stmt = db.prepare("INSERT INTO templates (name, steps) VALUES (?, ?)");
      const info = stmt.run(name, JSON.stringify(steps));
      res.json({ id: info.lastInsertRowid, name, steps });
    } catch (error: any) {
      console.error("Error saving template:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  app.delete("/api/templates/:id", (req, res) => {
    const stmt = db.prepare("DELETE FROM templates WHERE id = ?");
    stmt.run(req.params.id);
    res.json({ success: true });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
