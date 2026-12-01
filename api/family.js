import { randomBytes } from "node:crypto";
import { playableDays } from "../src/game/progress.js";

async function redis(command) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  const { result, error } = await response.json();
  if (!response.ok || error) throw new Error("Redis request failed");
  return result;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!["GET", "POST"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).end();
  }
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return res.status(503).json({ error: "Der gemeinsame Speicher ist noch nicht eingerichtet." });
  }

  const room = req.query.room;
  const days = req.method === "POST" ? req.body?.days : [];
  if (!Array.isArray(days) || days.length > 24 || !days.every((day) => playableDays.includes(day))) {
    return res.status(400).json({ error: "Ungültiger Spielstand." });
  }

  try {
    if (room === undefined && req.method === "POST") {
      const code = randomBytes(16).toString("hex");
      await redis(["SADD", `family:${code}`, "room", ...days]);
      return res.status(201).json({ room: code, days });
    }
    if (typeof room !== "string" || !/^[a-f0-9]{32}$/.test(room)) {
      return res.status(400).json({ error: "Ungültiger Einladungscode." });
    }
    const key = `family:${room}`;
    const saved = await redis(["SMEMBERS", key]);
    if (!saved.includes("room")) {
      return res.status(404).json({ error: "Dieser Familien-Spielstand wurde nicht gefunden." });
    }
    const missing = days.filter((day) => !saved.includes(String(day)));
    if (missing.length) await redis(["SADD", key, ...missing]);
    return res.status(200).json({ room, days: [...saved.filter((item) => item !== "room").map(Number), ...missing] });
  } catch {
    return res.status(503).json({ error: "Der gemeinsame Speicher ist gerade nicht erreichbar." });
  }
}
