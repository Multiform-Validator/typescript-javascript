import type { ValidateFunctions } from "../types";
import validateErrorMsg from "./validateErrorMsg";

export interface PersonNameOptionsParams {
  minLength?: number;
  maxLength?: number;
  errorMsg?: (string | null)[];
}

function validateLengths(minLength: number, maxLength: number): void {
  if (
    maxLength < 1 ||
    minLength < 1 ||
    typeof minLength !== "number" ||
    typeof maxLength !== "number"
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
 * The error messages follow this order:
 * [empty, contains numbers, contains special characters, not valid, too big]
 * @param value The name or surname to validate.
 * @param options The options passed by the user.
 * @param defaultErrorMsg The default error messages of the caller.
 * @param defaultMaxLength The default maximum length of the caller.
 */
export default function validatePersonName(
  value: string,
  { minLength, maxLength, errorMsg }: PersonNameOptionsParams,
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

  function getErrorMessage(index: number): ValidateFunctions {
    const errorMessage: string | null | undefined = errorMsg
      ? errorMsg[index]
      : null;

    return {
      isValid: false,
      errorMsg: errorMessage ?? defaultErrorMsg[index],
    };
  }

  if (!value) {
    return getErrorMessage(0);
  }

  if (value.length > maxValueLength) {
    return getErrorMessage(4);
  }

  if (value.length < minValueLength) {
    return getErrorMessage(3);
  }

  if (/\d/.test(value)) {
    return getErrorMessage(1);
  }

  // Letras de qualquer idioma (inclusive acentuadas), espaco, hifen e apostrofo
  if (/[^\p{L}\p{M}\s'’-]/u.test(value)) {
    return getErrorMessage(2);
  }

  // Separadores (espaco, hifen, apostrofo) so podem aparecer entre letras
  if (!/^[\p{L}\p{M}]+(?:[\s'’-][\p{L}\p{M}]+)*$/u.test(value)) {
    return getErrorMessage(3);
  }

  // Mesma letra 3 vezes seguidas
  if (/(\p{L})\1\1/u.test(value)) {
    return getErrorMessage(3);
  }

  return {
    isValid: true,
    errorMsg: null,
  };
}
