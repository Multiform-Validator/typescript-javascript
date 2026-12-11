import type { ValidateFunctions } from "./types";
import type { PersonNameOptionsParams } from "./utils/validatePersonName";
import validatePersonName from "./utils/validatePersonName";

const defaultErrorMsg: string[] = [
  "Surname cannot be empty",
  "Surname cannot contain numbers",
  "Surname cannot contain special characters",
  "This surname is not valid",
  "Surname too big, try again",
  "Surname too short",
];

type OptionsParams = PersonNameOptionsParams;

const defaultOptionsParams: OptionsParams = {
  minLength: undefined,
  maxLength: undefined,
  isRequired: true,
  errorMsg: defaultErrorMsg,
};

/**
 * @param surname
 * @param minLength
 * @param maxLength
 * @param isRequired
 * @param errorMsg
 * @default minLength number: default: 1
 * @default maxLength number: default: 100
 * @default isRequired boolean: default: true
 * @example validateSurname('de Oliveira Albuquerque Cavalcanti'); // Returns { isValid: true, errorMsg: null }
 * @example validateSurname('  José  '); // Returns { isValid: true, errorMsg: null } (surrounding spaces are ignored)
 * @example validateSurname('', { isRequired: false }); // Returns { isValid: true, errorMsg: null }
 * @info minLength cannot be greater than maxLength. Both must be integers.
 * @description Letters of any language (including accents) are accepted.
 * Between words, a single space, hyphen (- ‐ ‑ –) or apostrophe (' ’) is accepted.
 * A dot is accepted after a word, for abbreviations ("St. John", "J. R. R.").
 *
 * The value is normalized to NFC and trimmed before validation, and the length
 * is counted in Unicode code points. The value itself is not changed: trim it
 * before saving.
 *
 * This function returns 6 errors in the following order,
 *
 * default:
 *
 * [
 *   'Surname cannot be empty',
 *   'Surname cannot contain numbers',
 *   'Surname cannot contain special characters',
 *   'This surname is not valid',
 *   'Surname too big, try again',
 *   'Surname too short',
 * ]
 * @returns An object with 'isValid' (boolean) and 'errorMsg' (string) properties.
 */
function validateSurname(
  surname: string,
  options: OptionsParams = defaultOptionsParams,
): ValidateFunctions {
  return validatePersonName(surname, options, defaultErrorMsg, 100);
}

export default validateSurname;
