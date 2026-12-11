import type { ValidateFunctions } from "../types";
import calculateCheckDigit from "./calculateCheckDigit";
import { isDigit } from "./characters";
import { CNPJ_SIZE, CNPJ_SIZE_WITHOUT_DV } from "./constants";
import extractCnpjCharacters from "./extractCnpjCharacters";
import isFormationValid from "./isFormationValid";

const defaultErrorMsg: string[] = [
  "CNPJ invalid",
  "CNPJ must have 14 characters",
  "CNPJ is not valid",
];

/**
 * Validates a Brazilian CNPJ, both the legacy numeric format and the new
 * alphanumeric format (Receita Federal / SERPRO specification).
 *
 * Leading/trailing whitespace is ignored and the mask characters '.', '/' and '-'
 * are removed before validation. Letters must be uppercase (A-Z) and the
 * two check digits must be numeric.
 *
 * @param cnpj The CNPJ as a string.
 * @param errorMsg An optional array of custom error messages.
 * @param cnpjVersion Optional. "v1" accepts only the legacy numeric CNPJ.
 * "v2" or null (default) accepts both numeric and alphanumeric CNPJ.
 * @example cnpjIsValid('04.252.011/0001-10');
 * @example cnpjIsValid('12.ABC.345/01DE-35');
 * @example cnpjIsValid('04252011000110', null, 'v1');
 * @description This function returns three errors in the following order,
 *
 * If you want to use a default parameter, use null or leave Empty.
 *
 * Default:
 * ['CNPJ invalid', 'CNPJ must have 14 characters', 'CNPJ is not valid']
 * .
 *
 * Create a list of errors separated by commas in strings
 * @returns An object with 'isValid' (boolean) and 'errorMsg' (string) properties.
 */
function cnpjIsValid(
  cnpj: string,
  errorMsg: (string | null)[] | null = defaultErrorMsg,
  cnpjVersion: "v1" | "v2" | null = null,
): ValidateFunctions {
  if (typeof cnpj !== "string") {
    throw new TypeError("The input should be a string.");
  }

  // Check para saber se as mensagens que sao passadas sao validas
  // caso contrario retorna um ERRO
  if (errorMsg) {
    if (!Array.isArray(errorMsg)) {
      throw new Error("Must be an Array");
    }

    for (const element of errorMsg) {
      if (element != null && typeof element !== "string") {
        throw new TypeError(
          "All values within the array must be strings or null/undefined.",
        );
      }
    }
  }

  // Função interna para obter a mensagem de erro
  function getErrorMessage(index: number): string {
    const errorMessage: string | null | undefined = errorMsg
      ? errorMsg[index]
      : null;
    return errorMessage ?? defaultErrorMsg[index];
  }

  if (!cnpj) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(0), // 'CNPJ invalid'
    };
  }

  const chars: string[] = extractCnpjCharacters(cnpj);

  if (chars.length !== CNPJ_SIZE) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(1), // 'CNPJ must have 14 characters'
    };
  }

  if (!isFormationValid(chars)) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(2), // 'CNPJ is not valid'
    };
  }

  // v1 aceita apenas o CNPJ numerico legado
  if (cnpjVersion === "v1" && !chars.every(isDigit)) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(2), // 'CNPJ is not valid'
    };
  }

  const base: string[] = chars.slice(0, CNPJ_SIZE_WITHOUT_DV);
  const firstVerifier: number = calculateCheckDigit(base);
  const secondVerifier: number = calculateCheckDigit([
    ...base,
    String(firstVerifier),
  ]);

  if (
    chars[CNPJ_SIZE_WITHOUT_DV] !== String(firstVerifier) ||
    chars[CNPJ_SIZE_WITHOUT_DV + 1] !== String(secondVerifier)
  ) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(2), // 'CNPJ is not valid'
    };
  }

  return {
    isValid: true,
    errorMsg: null,
  };
}

export default cnpjIsValid;
