export const schoolArchive = {
  school: "Grundschule am Stadtpark",
  person: "Walter Winter",
};

export const decryptionSteps = 5;
export const encodedMessage = shiftLetters(
  "Du weißt, dass du von mir abhängig bist. Du weißt auch, was du in der vierten Klasse getan hast. Das würde dir Frida Frost niemals verzeihen. Du wirst mich und Frida Frost als Arbeitgeberin los. Also, nicht einknicken jetzt!",
  -decryptionSteps,
);

export function shiftLetters(message, offset) {
  return message.replace(/[a-z]/gi, (letter) => {
    const base = letter === letter.toUpperCase() ? 65 : 97;
    const position = letter.charCodeAt(0) - base;
    return String.fromCharCode(base + ((position + offset + 26) % 26));
  });
}
