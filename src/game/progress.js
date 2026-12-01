export const progressKey = "detektiv-app.solved-days.v1";
export const playableDays = Array.from({ length: 24 }, (_, index) => index + 1);

export function getCaseDate(now, testDay) {
  if (playableDays.some((day) => String(day) === testDay)) {
    return `2026-12-${testDay.padStart(2, "0")}`;
  }

  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function getAvailableDays(path, date) {
  return playableDays.filter((day) => day === 1 || path[day].unlockDate <= date);
}

export function getUnlockedKeys(path, days, type) {
  return new Set(days.flatMap((day) => path[day].unlocks[type]));
}

export function getNewlyUnlockedKeys(path, days, type) {
  const latestDay = days.at(-1);
  return new Set(latestDay ? path[latestDay].unlocks[type] : []);
}

export function answerMatches(expected, submitted) {
  const normalize = (value) =>
    value.trim().replace(/\s+/g, " ").toLocaleLowerCase("de-DE");
  return normalize(expected) === normalize(submitted);
}

export function loadSolvedDays(storage) {
  try {
    const stored = JSON.parse(storage.getItem(progressKey));
    return Array.isArray(stored)
      ? playableDays.filter((day) => stored.includes(day))
      : [];
  } catch {
    return [];
  }
}
