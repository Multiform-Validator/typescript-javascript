import { BASE_VALUE, CHECK_DIGIT_WEIGHTS } from "./constants";

/**
 * Calculates a CNPJ check digit. Each character is worth its ASCII code minus 48,
 * so digits keep their value and letters A-Z are worth 17-42.
 * @param chars - The 12 base characters (first DV) or the 12 base characters plus the first DV (second DV).
 */
export default function calculateCheckDigit(chars: string[]): number {
  const weightOffset: number = CHECK_DIGIT_WEIGHTS.length - chars.length;
  let sum: number = 0;

  for (let i: number = 0; i < chars.length; i++) {
    sum +=
      (chars[i].charCodeAt(0) - BASE_VALUE) *
      CHECK_DIGIT_WEIGHTS[weightOffset + i];
  }

  const remainder: number = sum % 11;

  return remainder < 2 ? 0 : 11 - remainder;
}
