import { useEffect, useState } from "react";
import { path } from "../data/data";
import {
  answerMatches,
  getAvailableDays,
  getCaseDate,
  getNewlyUnlockedKeys,
  getUnlockedKeys,
  loadSolvedDays,
  progressKey,
} from "./progress";

const testDay = import.meta.env.DEV
  ? new URLSearchParams(window.location.search).get("day")
  : null;

export default function useGame() {
  const [date, setDate] = useState(() => getCaseDate(new Date(), testDay));
  const [solvedDays, setSolvedDays] = useState(() => loadSolvedDays(window.localStorage));
  const [saveFailed, setSaveFailed] = useState(false);
  const availableDays = getAvailableDays(path, date);

  useEffect(() => {
    const refreshDate = () => setDate(getCaseDate(new Date(), testDay));
    const timer = window.setInterval(refreshDate, 1000);
    window.addEventListener("focus", refreshDate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  function solve(day, answer) {
    if (!availableDays.includes(day)) {
      return false;
    }
    const task = path[day];
    if (![task.answer, ...(task.acceptedAnswers ?? [])].some((expected) => answerMatches(expected, answer))) {
      return false;
    }

    const next = Array.from(new Set([...loadSolvedDays(window.localStorage), ...solvedDays, day]));
    setSolvedDays(next);
    try {
      window.localStorage.setItem(progressKey, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
    return true;
  }

  return {
    availableDays,
    solvedDays,
    saveFailed,
    solve,
    newlyUnlocked: (type) => getNewlyUnlockedKeys(path, availableDays, type),
    unlocked: (type) => getUnlockedKeys(path, availableDays, type),
  };
}
