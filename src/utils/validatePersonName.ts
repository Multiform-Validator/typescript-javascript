import type { ValidateFunctions } from "../types";
import validateErrorMsg from "./validateErrorMsg";

export interface PersonNameOptionsParams {
  minLength?: number;
  maxLength?: number;
  isRequired?: boolean;
  errorMsg?: (string | null)[];
}

const EMPTY_INDEX: number = 0;
const NUMBERS_INDEX: number = 1;
const SPECIAL_CHARACTERS_INDEX: number = 2;
const NOT_VALID_INDEX: number = 3;
const TOO_BIG_INDEX: number = 4;
const TOO_SHORT_INDEX: number = 5;

// Uma letra de qualquer idioma seguida de ate 2 marcas combinantes (acentos).
// Depois do NFC, nomes reais tem no maximo 2; mais que isso e texto "zalgo".
const WORD: string = "(?:\\p{L}\\p{M}{0,2})+";
// Espaco, hifens (- ‐ ‑ –) e apostrofos (' ’) entre palavras,
// ou ponto de abreviacao seguido opcionalmente de espaco ("St. John", "J.R.")
const SEPARATOR: string = "(?:[ \\-\\u2010\\u2011\\u2013'\\u2019]|\\. ?)";

const ALLOWED_CHARACTERS_REGEX: RegExp = /^[\p{L}\p{M} \-‐‑–'’.]+$/u;
const STRUCTURE_REGEX: RegExp = new RegExp(
  `^${WORD}(?:${SEPARATOR}${WORD})*\\.?$`,
  "u",
);
const NUMBER_REGEX: RegExp = /\p{N}/u;
// Mesma letra 3 vezes seguidas, sem diferenciar maiusculas ("aaa", "Aaa", "Johnnn")
const REPEATED_LETTER_REGEX: RegExp = /(\p{L})\1\1/iu;

function validateLengths(minLength: number, maxLength: number): void {
  if (
    !Number.isInteger(minLength) ||
    !Number.isInteger(maxLength) ||
    minLength < 1 ||
    maxLength < 1
  ) {
    throw new Error(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
  }

  if (minLength > maxLength) {
    throw new Error("minLength cannot be greater than maxLength");
  }
}

/**
 * Shared implementation of validateName and validateSurname.
 *
 * The value is normalized to NFC and trimmed before validation, and the length
 * is counted in Unicode code points.
 *
 * The error messages follow this order:
 * [empty, contains numbers, contains special characters, not valid, too big, too short]
 * @param value The name or surname to validate.
 * @param options The options passed by the user.
 * @param defaultErrorMsg The default error messages of the caller.
 * @param defaultMaxLength The default maximum length of the caller.
 */
export default function validatePersonName(
  value: string,
  { minLength, maxLength, isRequired, errorMsg }: PersonNameOptionsParams,
  defaultErrorMsg: string[],
  defaultMaxLength: number,
): ValidateFunctions {
  if (typeof value !== "string") {
    throw new TypeError("The input should be a string.");
  }

  validateErrorMsg(errorMsg);

  const minValueLength: number = minLength ?? 1;
  const maxValueLength: number = maxLength ?? defaultMaxLength;

  validateLengths(minValueLength, maxValueLength);

  function createErrorResponse(index: number): ValidateFunctions {
    const errorMessage: string | null | undefined = errorMsg
      ? errorMsg[index]
      : null;

    return {
      isValid: false,
      errorMsg: errorMessage ?? defaultErrorMsg[index],
    };
  }

  // NFC garante o mesmo resultado para "é" (1 caractere) e "e" + acento combinante
  const normalizedValue: string = value.normalize("NFC").trim();

  if (!normalizedValue) {
    if (isRequired === false) {
      return {
        isValid: true,
        errorMsg: null,
      };
    }

    return createErrorResponse(EMPTY_INDEX);
  }

  // Conta code points, para que letras fora do BMP contem como 1
  const valueLength: number = Array.from(normalizedValue).length;

  if (valueLength > maxValueLength) {
    return createErrorResponse(TOO_BIG_INDEX);
  }

  if (valueLength < minValueLength) {
    return createErrorResponse(TOO_SHORT_INDEX);
  }

  if (NUMBER_REGEX.test(normalizedValue)) {
    return createErrorResponse(NUMBERS_INDEX);
  }

  if (!ALLOWED_CHARACTERS_REGEX.test(normalizedValue)) {
    return createErrorResponse(SPECIAL_CHARACTERS_INDEX);
  }

  // Separadores so podem aparecer entre palavras e marcas so depois de letras
  if (!STRUCTURE_REGEX.test(normalizedValue)) {
    return createErrorResponse(NOT_VALID_INDEX);
  }

  if (REPEATED_LETTER_REGEX.test(normalizedValue)) {
    return createErrorResponse(NOT_VALID_INDEX);
  }

  return {
    isValid: true,
    errorMsg: null,
  };
}
