/**
 * @example isNumber(123)
 * @example isNumber('abc') // false
 * @example isNumber('12abc') // false
 * @example isNumber('-1.5e3') // true
 * @description Checks that the value is a valid number.
 * @returns true if the value is a valid number, false otherwise.
 */
function isNumber(value: unknown): boolean {
  if (value === null || value === undefined || typeof value === "boolean") {
    return false;
  }

  if (typeof value === "string") {
    // Decimal com sinal opcional e notacao cientifica opcional.
    // Rejeita "12abc", "", "0x10", "Infinity" etc.
    const numberRegex: RegExp = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i;
    const trimmedValue: string = value.trim();

    return (
      numberRegex.test(trimmedValue) && Number.isFinite(Number(trimmedValue))
    );
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  return false;
}
export default isNumber;
