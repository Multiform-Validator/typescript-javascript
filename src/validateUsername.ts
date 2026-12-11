import type { ValidateFunctions } from "./types";
import validateErrorMsg from "./utils/validateErrorMsg";

const defaultErrorMsg: string[] = [
  "Username cannot be empty",
  "Username too short",
  "This username is too long",
];

interface OptionsParams {
  minLength?: number;
  maxLength?: number;
  cbValidate?: (username: string) => ValidateFunctions;
  errorMsg?: (string | null)[];
}

const defaultOptionsParams: OptionsParams = {
  minLength: undefined,
  maxLength: undefined,
  cbValidate: undefined,
  errorMsg: defaultErrorMsg,
};

/**
 * @param username
 * @param minLength optional
 * @param maxLength optional
 * @param cbValidate optional
 * @param errorMsg optional
 * @default minLength number: 1
 * @default maxLength number: Infinity
 * @default cbValidate function: undefined
 * @info minLength cannot be greater than maxLength
 * @description This function returns 3 errors in the following order,
 *
 * If you want to use a default parameter, use null.
 *
 * Default:
 * [
 *   "Username cannot be empty",
 *   "Username too short", // Username must be between ${minLength} and ${maxLength} characters
 *   "This username is too long", // Username must be between ${minLength} and ${maxLength} characters
 * ]
 *
 * Create a list of errors separated by commas in strings
 * @returns An object with "isValid" (boolean) and "errorMsg" (string) properties.
 */
function validateUsername(
  username: string,
  {
    minLength,
    maxLength,
    cbValidate,
    errorMsg,
  }: OptionsParams = defaultOptionsParams,
): ValidateFunctions {
  if (typeof username !== "string") {
    throw new TypeError("The input should be a string.");
  }

  validateErrorMsg(errorMsg);

  const minLengthUsername: number = minLength ?? 1;
  const maxLengthUsername: number = maxLength ?? Infinity;

  if (!username) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(
        0,
        errorMsg,
        minLengthUsername,
        maxLengthUsername,
      ),
    };
  }

  validateLengthParams(minLengthUsername, maxLengthUsername);

  if (username.length < minLengthUsername) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(
        1,
        errorMsg,
        minLengthUsername,
        maxLengthUsername,
      ),
    };
  }
  if (username.length > maxLengthUsername) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(
        2,
        errorMsg,
        minLengthUsername,
        maxLengthUsername,
      ),
    };
  }

  const cbValidateResult: ValidateFunctions | undefined =
    cbValidate?.(username);

  if (cbValidateResult && !cbValidateResult.isValid) {
    return cbValidateResult;
  }

  return {
    isValid: true,
    errorMsg: null,
  };
}

function validateLengthParams(
  minLengthUsername: number,
  maxLengthUsername: number,
): void {
  if (
    typeof minLengthUsername !== "number" ||
    typeof maxLengthUsername !== "number"
  ) {
    throw new Error("maxLength or minLength must be a number");
  }

  if (minLengthUsername > maxLengthUsername) {
    throw new Error("Minimum cannot be greater than maximum");
  }

  if (minLengthUsername < 1 || maxLengthUsername < 1) {
    throw new Error("Size parameters cannot be less than one");
  }
}

function getErrorMessage(
  index: number,
  errorMsg: (string | null)[] | undefined,
  minLengthUsername: number,
  maxLengthUsername: number,
): string {
  const errorMessage: string | null = errorMsg
    ? errorMsg[index]
    : defaultErrorMsg[index];
  if (
    errorMessage === "Username too short" ||
    errorMessage === "This username is too long"
  ) {
    return `Username must be between ${minLengthUsername.toString()} and ${maxLengthUsername.toString()} characters`;
  }
  return errorMessage ?? defaultErrorMsg[index];
}

export default validateUsername;
