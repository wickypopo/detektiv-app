export const schoolArchive = {
  school: "Fördeschule Kiel",
  className: "8B",
  formerClassmate: "Peter Present",
};

export const decodedMessage = "Du weißt, was du in der Schule getan hast";

export function shiftLetters(message, offset) {
  return message.replace(/[a-z]/gi, (letter) => {
    const base = letter === letter.toUpperCase() ? 65 : 97;
    const position = letter.charCodeAt(0) - base;
    return String.fromCharCode(base + ((position + offset + 26) % 26));
  });
}

export const encodedMessage = shiftLetters(decodedMessage, 3);
