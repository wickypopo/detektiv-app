export const progressKey = "detektiv-app.solved-days.v1";
const progressBackupKey = "detektiv-app.solved-days.backup.v1";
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

const normalizeAnswer = (value) =>
  value.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("de-DE");

export function answerMatches(expected, submitted) {
  const solution = normalizeAnswer(expected);
  const answer = normalizeAnswer(submitted);
  if (/^fl-ups \d{4}$/.test(solution)) {
    return solution.replace(/[- ]/g, "") === answer.replace(/[- ]/g, "");
  }
  if (/^(dhl-ki|ups-mia)-\d{3}$/.test(solution)) {
    return solution.replace(/-/g, "") === answer.replace(/[- ]/g, "");
  }
  if (/^[a-z]{2} \d+$/.test(solution)) {
    return solution.replace(" ", "") === answer.replace(/[- ]/g, "");
  }
  return solution === answer.replace(/[.!?]+$/, "") || solution === answer;
}

export function answerFeedback(expected, submitted) {
  const solution = normalizeAnswer(expected);
  const answer = normalizeAnswer(submitted);
  if (/^fl-ups \d{4}$/.test(solution)) {
    return "Gesucht ist das Kennzeichen aus der UPS-Transportübersicht. Vergleiche die Abfahrtszeit mit der DHL-Auftragsbestätigung.";
  }
  if (/^(dhl-ki|ups-mia)-\d{3}$/.test(solution)) {
    return "Gesucht ist die Fahrzeug-ID aus der Transportübersicht. Vergleiche die Abfahrtszeit mit der DHL-Auftragsbestätigung.";
  }
  if (/^[a-z]{2} \d+$/.test(solution)) {
    return "Gesucht ist eine Flugnummer aus zwei Buchstaben und Ziffern.";
  }
  if (solution.length >= 5 && answer.length >= 3) {
    if (solution.split(" ").includes(answer)) {
      return "Nah dran! Ergänze den fehlenden Teil der Antwort.";
    }
    let index = 0;
    while (index < answer.length && answer[index] === solution[index]) index++;
    const remaining = answer.slice(index);
    const target = solution.slice(index);
    if (
      remaining.slice(1) === target ||
      remaining === target.slice(1) ||
      remaining.slice(1) === target.slice(1)
    ) {
      return "Nah dran! Prüfe die Schreibweise noch einmal.";
    }
  }
  return "Die Antwort stimmt noch nicht. Schau noch einmal in den Hinweisen zur Aufgabe nach.";
}

function readDays(storage, key) {
  try {
    const stored = JSON.parse(storage.getItem(key));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function loadSolvedDays(storage) {
  const primary = readDays(storage, progressKey);
  const backup = readDays(storage, progressBackupKey);
  return playableDays.filter((day) => primary.includes(day) || backup.includes(day));
}

export function saveSolvedDays(storage, days) {
  const stored = loadSolvedDays(storage);
  const merged = playableDays.filter((day) => stored.includes(day) || days.includes(day));
  const serialized = JSON.stringify(merged);
  storage.setItem(progressBackupKey, serialized);
  storage.setItem(progressKey, serialized);
  return merged;
}
