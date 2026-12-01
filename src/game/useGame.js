import { useEffect, useState } from "react";
import { path } from "../data/data";
import useFamilyGame from "./useFamilyGame";
import {
  answerMatches,
  getAvailableDays,
  getCaseDate,
  getNewlyUnlockedKeys,
  getUnlockedKeys,
  loadSolvedDays,
  progressKey,
} from "./progress";

const testDay = new URLSearchParams(window.location.search).get("day");

export default function useGame() {
  const [date, setDate] = useState(() => getCaseDate(new Date(), testDay));
  const [solvedDays, setSolvedDays] = useState(() => loadSolvedDays(window.localStorage));
  const [saveFailed, setSaveFailed] = useState(false);
  const family = useFamilyGame();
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
    const correct = task.questions
      ? Array.isArray(answer) && answer.length === task.questions.length &&
        task.questions.every((question, index) => answerMatches(question.answer, answer[index]))
      : typeof answer === "string" &&
        [task.answer, ...(task.acceptedAnswers ?? [])].some((expected) => answerMatches(expected, answer));
    if (!correct) {
      return false;
    }

    if (family.room) {
      family.solve(day);
      return true;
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
    solvedDays: family.room ? family.days : solvedDays,
    family,
    saveFailed,
    solve,
    newlyUnlocked: (type) => getNewlyUnlockedKeys(path, availableDays, type),
    unlocked: (type) => getUnlockedKeys(path, availableDays, type),
  };
}
