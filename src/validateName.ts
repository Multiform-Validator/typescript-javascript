import type { ValidateFunctions } from "./types";
import type { PersonNameOptionsParams } from "./utils/validatePersonName";
import validatePersonName from "./utils/validatePersonName";

const defaultErrorMsg: string[] = [
  "Name cannot be empty",
  "Name cannot contain numbers",
  "Name cannot contain special characters",
  "This name is not valid",
  "Name too big, try again",
  "Name too short",
];

type OptionsParams = PersonNameOptionsParams;

const defaultOptionsParams: OptionsParams = {
  minLength: undefined,
  maxLength: undefined,
  isRequired: true,
  errorMsg: defaultErrorMsg,
};

/**
 * @param name
 * @param minLength
 * @param maxLength
 * @param isRequired
 * @param errorMsg
 * @default minLength number: default: 1
 * @default maxLength number: default: 50
 * @default isRequired boolean: default: true
 * @example validateName('John', { minLength: 2, maxLength: 20 }); // Returns { isValid: true, errorMsg: null }
 * @example validateName('  José  '); // Returns { isValid: true, errorMsg: null } (surrounding spaces are ignored)
 * @example validateName('', { isRequired: false }); // Returns { isValid: true, errorMsg: null }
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
 *   'Name cannot be empty',
 *   'Name cannot contain numbers',
 *   'Name cannot contain special characters',
 *   'This name is not valid',
 *   'Name too big, try again',
 *   'Name too short',
 * ]
 * @returns An object with 'isValid' (boolean) and 'errorMsg' (string) properties.
 */
function validateName(
  name: string,
  options: OptionsParams = defaultOptionsParams,
): ValidateFunctions {
  return validatePersonName(name, options, defaultErrorMsg, 50);
}

export default validateName;
