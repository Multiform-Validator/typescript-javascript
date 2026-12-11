import { isMaskCharacter } from "./characters";

/**
 * Trims ASCII control characters and spaces (code <= 32) from both ends.
 */
function trim(value: string): string {
  let start: number = 0;
  while (start < value.length && value.charCodeAt(start) <= 32) {
    start++;
  }

  let end: number = value.length;
  while (end > start && value.charCodeAt(end - 1) <= 32) {
    end--;
  }

  return value.slice(start, end);
}

/**
 * Trims the CNPJ and removes the mask characters ('.', '/', '-').
 * Any other character is kept, so it is counted in the length check.
 */
export default function extractCnpjCharacters(cnpj: string): string[] {
  const chars: string[] = [];

  for (const char of trim(cnpj)) {
    if (!isMaskCharacter(char)) {
      chars.push(char);
    }
  }

  return chars;
}
