import { isDigit, isUppercaseLetterOrDigit } from "./characters";
import { CNPJ_SIZE_WITHOUT_DV } from "./constants";

/**
 * Checks that the 12 base characters are uppercase letters or digits,
 * that both check digits are numeric and that the CNPJ is not only zeroes.
 * @param chars - The 14 CNPJ characters without mask.
 */
export default function isFormationValid(chars: string[]): boolean {
  for (let i: number = 0; i < CNPJ_SIZE_WITHOUT_DV; i++) {
    if (!isUppercaseLetterOrDigit(chars[i])) {
      return false;
    }
  }

  const hasNumericCheckDigits: boolean =
    isDigit(chars[CNPJ_SIZE_WITHOUT_DV]) &&
    isDigit(chars[CNPJ_SIZE_WITHOUT_DV + 1]);

  const hasOnlyZeroes: boolean = chars.every((char: string) => char === "0");

  return hasNumericCheckDigits && !hasOnlyZeroes;
}
