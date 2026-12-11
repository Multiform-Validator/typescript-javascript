import type { ValidateFunctions } from "./types";
import isEmail from "./isEmail";

const defaultErrorMsg: string[] = [
  "Email cannot be empty",
  "This e-mail is not valid",
  "Email too big, try again",
  "This email is not valid in the country",
  "Email domain is not allowed.",
];

const validDomainsDefault: string[] = [
  "@gmail.com",
  "@outlook.com",
  "@yahoo.com",
  "@icloud.com",
  "@hotmail.com",
  "@mail.ru",
  "@yandex.ru",
  "@gmx.com",
  "@zoho.com",
  "@protonmail.com",
  "@protonmail.ch",
];

interface OptionsParams {
  maxLength?: number;
  country?: string;
  errorMsg?: (string | null)[];
  validDomains?: boolean | string[];
}

const defaultOptionsParams: OptionsParams = {
  maxLength: undefined,
  country: "",
  errorMsg: defaultErrorMsg,
  validDomains: false,
};

/**
 * @param email
 * @param maxLength optional
 * @param country optional
 * @param errorMsg optional
 * @param validDomains optional
 * @default maxLength number: 400, validDomains = false
 * @example validateEmail('foor@bar.com', { maxLength: 30, country: "us" });
 * @example validateEmail('foor@bar.com', { maxLength: 30 });
 * @example validateEmail('foor@bar.com', { maxLength: 30, errorMsg: ['My own error message'] }); Country is set to null
 * @example validateEmail('joao@myOwnDomain.com', { validDomains: ['@myOwnDomain.com'] });
 * @example validateEmail('joaoaoao@gmail.com.com', { validDomains: true } );
 * @description This function returns six errors in the following order,
 *
 * If you want to use a default parameter, use null.
 *
 * Default:
 * ['Email cannot be empty', 'This e-mail is not valid', 'Email cannot be greater than ${maxEmailLength} characters', 'This email is not valid in the country','Email domain is not allowed.']
 *
 * Create a list of errors separated by commas in strings
 *
 * @description You can also pass a list of domains that will be allowed, if you leave the parameter empty, it will be set to false and no check will be performed, you can also pass only true and the following list will be used by default:
 *
 * Default:
 * ['@gmail.com', '@outlook.com', '@yahoo.com', '@icloud.com', '@hotmail.com',
  '@mail.ru', '@yandex.ru', '@gmx.com', '@zoho.com', '@protonmail.com', '@protonmail.ch'];

 * You can also create a custom list, your list will completely replace the default list.

	DOCUMENTATION: https://gabriel-logan.github.io/multiform-validator/srcPage/subPages/functions/validateEmail

 * @returns An object with 'isValid' (boolean) and 'errorMsg' (string) properties.
 */
function validateEmail(
  email: string,
  {
    maxLength,
    country,
    errorMsg,
    validDomains,
  }: OptionsParams = defaultOptionsParams,
): ValidateFunctions {
  if (typeof email !== "string") {
    throw new TypeError("The input should be a string.");
  }

  const allowedDomains: string[] | null = getAllowedDomains(
    validDomains ?? false,
  );

  validateErrorMsg(errorMsg);

  const maxEmailLength: number = validateMaxLength(maxLength);

  if (!email) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(0, errorMsg, maxEmailLength),
    };
  }

  if (allowedDomains && !isDomainAllowed(email, allowedDomains)) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(4, errorMsg, maxEmailLength),
    };
  }
  if (!isEmail(email)) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(1, errorMsg, maxEmailLength),
    };
  }
  if (email.length > maxEmailLength) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(2, errorMsg, maxEmailLength),
    };
  }
  if (country && !email.endsWith(`.${country}`)) {
    return {
      isValid: false,
      errorMsg: getErrorMessage(3, errorMsg, maxEmailLength),
    };
  }
  return {
    isValid: true,
    errorMsg: null,
  };
}

/**
 * Normalizes the allowed domains: removes the leading '@' and converts to lowercase,
 * so both '@gmail.com' and 'gmail.com' are accepted.
 */
function getAllowedDomains(validDomains: boolean | string[]): string[] | null {
  if (Array.isArray(validDomains) && validDomains.length > 0) {
    return validDomains.map((domain: string) =>
      domain.replace(/^@/, "").toLowerCase(),
    );
  }

  if (validDomains) {
    return validDomainsDefault.map((domain: string) =>
      domain.replace(/^@/, "").toLowerCase(),
    );
  }

  return null;
}

/**
 * Compares the whole domain (the part after the last '@'), so 'gmail.com'
 * does not allow 'evilgmail.com' or 'gmail.com.evil.com'.
 */
function isDomainAllowed(email: string, allowedDomains: string[]): boolean {
  const emailDomain: string = email
    .slice(email.lastIndexOf("@") + 1)
    .toLowerCase();

  return allowedDomains.includes(emailDomain);
}

function validateErrorMsg(errorMsg: (string | null)[] | undefined): void {
  if (errorMsg) {
    if (!Array.isArray(errorMsg))
      throw new Error("errorMsg must be an Array or null");
    for (const element of errorMsg) {
      if (element != null && typeof element !== "string") {
        throw new TypeError(
          "All values within the array must be strings or null/undefined.",
        );
      }
    }
  }
}

function validateMaxLength(maxLength: number | undefined): number {
  if (maxLength || maxLength === 0) {
    if (maxLength < 1 || typeof maxLength !== "number") {
      throw new Error("maxLength must be a number and cannot be less than 1");
    }
  }
  return maxLength ?? 400;
}

function getErrorMessage(
  index: number,
  errorMsg: (string | null)[] | undefined,
  maxEmailLength: number,
): string {
  const errorMessage: string | null = errorMsg
    ? errorMsg[index]
    : defaultErrorMsg[index];
  if (errorMessage === "Email too big, try again") {
    return `Email cannot be greater than ${maxEmailLength.toString()} characters`;
  }
  return errorMessage ?? defaultErrorMsg[index];
}
export default validateEmail;
