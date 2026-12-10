import express from "express";

export const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// CRUD mínimo em memória, só pra ter o que testar e escanear com ZAP
const items = new Map();
let nextId = 1;

app.get("/items", (_req, res) => res.json([...items.values()]));

app.post("/items", (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "name é obrigatório" });
  }
  const item = { id: nextId++, name: name.trim() };
  items.set(item.id, item);
  res.status(201).json(item);
});

app.get("/items/:id", (req, res) => {
  const item = items.get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: "não encontrado" });
  res.json(item);
});

app.delete("/items/:id", (req, res) => {
  const existed = items.delete(Number(req.params.id));
  res.status(existed ? 204 : 404).end();
});