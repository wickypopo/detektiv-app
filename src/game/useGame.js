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
  saveSolvedDays,
} from "./progress";

const testDay = new URLSearchParams(window.location.search).get("day");
const badgeKey = "detektiv-app.opened-badges.v1";

function loadOpenedBadges() {
  try {
    const opened = JSON.parse(window.localStorage.getItem(badgeKey));
    return Array.isArray(opened) ? opened : [];
  } catch {
    return [];
  }
}

export default function useGame() {
  const [date, setDate] = useState(() => getCaseDate(new Date(), testDay));
  const [solvedDays, setSolvedDays] = useState(() => loadSolvedDays(window.localStorage));
  const [saveFailed, setSaveFailed] = useState(false);
  const [openedBadges, setOpenedBadges] = useState(loadOpenedBadges);
  const family = useFamilyGame();
  const availableDays = getAvailableDays(path, date);
  const badgeId = (type, key) => `${availableDays.at(-1)}:${type}:${key}`;

  function dismissBadge(type, key) {
    const id = badgeId(type, key);
    if (openedBadges.includes(id)) return;
    const next = [...new Set([...loadOpenedBadges(), ...openedBadges, id])];
    setOpenedBadges(next);
    try {
      window.localStorage.setItem(badgeKey, JSON.stringify(next));
    } catch {
      // Badges can still be dismissed for the current session.
    }
  }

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

    const next = [...new Set([...solvedDays, day])];
    try {
      setSolvedDays(saveSolvedDays(window.localStorage, next));
      setSaveFailed(false);
    } catch {
      setSolvedDays(next);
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
    dismissBadge,
    badgeDismissed: (type, key) => openedBadges.includes(badgeId(type, key)),
    newlyUnlocked: (type) => getNewlyUnlockedKeys(path, availableDays, type),
    unlocked: (type) => getUnlockedKeys(path, availableDays, type),
  };
}
