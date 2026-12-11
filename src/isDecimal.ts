/**
 * @example isDecimal('123.45'); // true
 * @example isDecimal('-123.45'); // true
 * @example isDecimal('0.123'); // true
 * @example isDecimal('123,45'); // true
 * @example isDecimal('.5'); // true
 * @example isDecimal('-5'); // false (integer)
 * @example isDecimal('5.'); // false (no digits after the separator)
 * @example isDecimal('1,234.56'); // false (invalid format)
 * @example isDecimal('1.234,56'); // false (invalid format)
 * @example isDecimal('abc'); // false (not a valid number)
 * @example isDecimal('12a.34'); // false (not a valid number)
 * @example isDecimal('12.34.56'); // false (not a valid number)
 * @description Values have to be passed as a string
 * @returns true or false
 */
function isDecimal(value: string | number): boolean {
  let getValued: string | number = value;
  validateInput(getValued);

  if (typeof getValued === "number") {
    if (Number.isInteger(getValued)) {
      return false;
    }
    getValued = getValued.toString();
  }

  if (getValued.trim().length === 0) {
    throw new Error("Input value must not be an empty string.");
  }

  if (isInteger(getValued)) {
    return false;
  }

  if (!isValidDecimal(getValued)) {
    return false;
  }

  return true;
}

function validateInput(value: string | number): void {
  if (typeof value === "number" && Number.isNaN(value)) {
    throw new TypeError("Input value must not be NaN.");
  }

  if (typeof value === "number" && !isFinite(value)) {
    throw new TypeError("Input value must not be Infinity, -Infinity or NaN.");
  }

  if (typeof value !== "string" && typeof value !== "number") {
    throw new TypeError("Input value must be a string or a number.");
  }
}

function isInteger(value: string): boolean {
  const integerRegex: RegExp = /^[-+]?\d+$/;
  return integerRegex.test(value);
}

function isValidDecimal(value: string): boolean {
  // Exige ao menos um digito depois do separador ('.' ou ',')
  const decimalRegex: RegExp = /^[-+]?\d*[,.]\d+$/;
  return decimalRegex.test(value);
}

export default isDecimal;
