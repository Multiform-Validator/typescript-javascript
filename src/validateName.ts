import type { ValidateFunctions } from "./types";
import type { PersonNameOptionsParams } from "./utils/validatePersonName";
import validatePersonName from "./utils/validatePersonName";

const defaultErrorMsg: string[] = [
  "Name cannot be empty",
  "Name cannot contain numbers",
  "Name cannot contain special characters",
  "This name is not valid",
  "Name too big, try again",
];

type OptionsParams = PersonNameOptionsParams;

const defaultOptionsParams: OptionsParams = {
  minLength: undefined,
  maxLength: undefined,
  errorMsg: defaultErrorMsg,
};

/**
 * @param name
 * @param minLength
 * @param maxLength
 * @param errorMsg
 * @default minLength number: default: 1
 * @default maxLength number: default: 20
 * @example validateName('John', { minLength: 2, maxLength: 20 }); // Returns { isValid: true, errorMsg: null }
 * @info minLength cannot be greater than maxLength
 * @description Letters of any language (including accents) are accepted, and
 * spaces, hyphens and apostrophes are accepted between letters.
 *
 * This function returns 5 errors in the following order,
 *
 * default:
 *
 * [
 *   'Name cannot be empty',
 *   'Name cannot contain numbers',
 *   'Name cannot contain special characters',
 *   'This name is not valid',
 *   'Name too big, try again',
 * ]
 * @returns An object with 'isValid' (boolean) and 'errorMsg' (string) properties.
 */
function validateName(
  name: string,
  options: OptionsParams = defaultOptionsParams,
): ValidateFunctions {
  return validatePersonName(name, options, defaultErrorMsg, 20);
}

export default validateName;
