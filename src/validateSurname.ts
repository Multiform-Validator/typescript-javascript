import type { ValidateFunctions } from "./types";
import type { PersonNameOptionsParams } from "./utils/validatePersonName";
import validatePersonName from "./utils/validatePersonName";

const defaultErrorMsg: string[] = [
  "Surname cannot be empty",
  "Surname cannot contain numbers",
  "Surname cannot contain special characters",
  "This surname is not valid",
  "Surname too big, try again",
];

type OptionsParams = PersonNameOptionsParams;

const defaultOptionsParams: OptionsParams = {
  minLength: undefined,
  maxLength: undefined,
  errorMsg: defaultErrorMsg,
};

/**
 * @param surname
 * @param minLength
 * @param maxLength
 * @param errorMsg
 * @default minLength number: default: 1
 * @default maxLength number: default: 25
 * @example validateSurname('Jackson', { minLength: 3, maxLength: 25 });
 * @info minLength cannot be greater than maxLength
 * @description Letters of any language (including accents) are accepted, and
 * spaces, hyphens and apostrophes are accepted between letters.
 *
 * This function returns 5 errors in the following order,
 *
 * default:
 *
 * [
 *   'Surname cannot be empty',
 *   'Surname cannot contain numbers',
 *   'Surname cannot contain special characters',
 *   'This surname is not valid',
 *   'Surname too big, try again',
 * ]
 * @returns An object with 'isValid' (boolean) and 'errorMsg' (string) properties.
 */
function validateSurname(
  surname: string,
  options: OptionsParams = defaultOptionsParams,
): ValidateFunctions {
  return validatePersonName(surname, options, defaultErrorMsg, 25);
}

export default validateSurname;
