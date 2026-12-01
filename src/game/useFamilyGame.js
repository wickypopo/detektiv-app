import { useEffect, useRef, useState } from "react";
import { playableDays } from "./progress";

async function request(room, days, signal) {
  const query = room ? `?room=${encodeURIComponent(room)}` : "";
  const response = await fetch(`/api/family${query}`, {
    signal,
    ...(days && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ days }),
    }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

const cacheKey = (room) => `detektiv-app.family.${room}`;

function cachedDays(room) {
  try {
    const days = JSON.parse(localStorage.getItem(cacheKey(room)));
    return Array.isArray(days) ? playableDays.filter((day) => days.includes(day)) : [];
  } catch {
    return [];
  }
}

export default function useFamilyGame() {
  const [room, setRoom] = useState(() => new URLSearchParams(location.search).get("familie") || "");
  const [days, setDays] = useState(() => cachedDays(room));
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);
  const [creating, setCreating] = useState(false);
  const progress = useRef(days);
  const synced = useRef([]);

  function remember(code, next) {
    progress.current = next;
    setDays(next);
    try {
      localStorage.setItem(cacheKey(code), JSON.stringify(next));
    } catch {
      // The server can still save progress for this session.
    }
  }

  useEffect(() => {
    if (!room) return;
    const controller = new AbortController();
    let syncing = false;

    async function sync() {
      if (syncing || document.hidden) return;
      syncing = true;
      try {
        const pending = progress.current.filter((day) => !synced.current.includes(day));
        const result = await request(room, pending.length ? pending : undefined, controller.signal);
        if (controller.signal.aborted) return;
        synced.current = result.days;
        remember(room, [...new Set([...progress.current, ...result.days])]);
        setConnected(true);
        setError("");
      } catch {
        if (!controller.signal.aborted) {
          setError("Synchronisierung nicht möglich. Die App versucht es erneut.");
        }
      } finally {
        syncing = false;
      }
    }

    sync();
    const timer = window.setInterval(sync, 5000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [room]);

  function selectRoom(code) {
    const url = new URL(location.href);
    if (code) url.searchParams.set("familie", code);
    else url.searchParams.delete("familie");
    history.replaceState(null, "", url);
    setRoom(code);
  }

  async function create(initialDays) {
    setCreating(true);
    setError("");
    try {
      const result = await request("", initialDays);
      synced.current = result.days;
      remember(result.room, result.days);
      setConnected(true);
      selectRoom(result.room);
    } catch (failure) {
      setError(failure instanceof SyntaxError ? "Der gemeinsame Speicher ist hier nicht verfügbar." : failure.message);
    } finally {
      setCreating(false);
    }
  }

  function leave() {
    progress.current = [];
    synced.current = [];
    setDays([]);
    setConnected(false);
    setError("");
    selectRoom("");
  }

  function solve(day) {
    if (!progress.current.includes(day)) remember(room, [...progress.current, day]);
  }

  const invite = new URL(location.pathname, location.origin);
  if (room) invite.searchParams.set("familie", room);

  return { room, days, error, connected, creating, create, leave, solve, invite: invite.href };
}
