const MONTH_NAMES: string[] = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function isValidDayMonthYear(
  year: number,
  month: number,
  day: number,
): boolean {
  if (year < 1000 || year > 9999 || month < 1 || month > 12 || day < 1) {
    return false;
  }

  const daysInMonth: number[] = [
    31,
    isLeapYear(year) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return day <= daysInMonth[month - 1];
}

/**
 * Accepts the full English month name or its 3-letter abbreviation (case-insensitive).
 * @returns The month number (1-12) or 0 if the name is not a month.
 */
function getMonthFromName(name: string): number {
  const lowerName: string = name.toLowerCase();

  const index: number = MONTH_NAMES.findIndex(
    (monthName: string) =>
      monthName === lowerName || monthName.slice(0, 3) === lowerName,
  );

  return index + 1;
}

/**
 * @example isDate('2023-07-24'); // true
 * @example isDate('2023/07/24'); // true
 * @example isDate('24-07-2023'); // true
 * @example isDate('24/07/2023'); // true
 * @example isDate('07/24/2023'); // true
 * @example isDate('July 24, 2023'); // true
 * @example isDate('Jul 24, 2023'); // true
 * @example isDate('2023/07-24'); // false (mixed separators)
 * @example isDate('Foo 24, 2023'); // false (invalid month name)
 * @example isDate('2023-13-24'); // false (invalid month)
 * @example isDate('2023-07-40'); // false (invalid day)
 * @example isDate('2023-07'); // false (incomplete date)
 * @example isDate('Hello'); // false (not a valid date format)
 * @description Values have to be passed as a string.
 *
 * 'XX/XX/YYYY' and 'XX-XX-YYYY' are accepted if the date is valid as
 * either 'MM/DD/YYYY' or 'DD/MM/YYYY'.
 */
function isDate(value: string): boolean {
  if (typeof value !== "string") {
    throw new TypeError("Input value must be a string.");
  }

  if (value.trim().length === 0) {
    throw new Error("Input value must not be an empty string.");
  }

  // O backreference \2 garante o mesmo separador ('-' ou '/') nas duas posicoes
  const yearFirstMatch: RegExpExecArray | null =
    /^(\d{4})([-/])(\d{2})\2(\d{2})$/.exec(value);

  if (yearFirstMatch) {
    // 'YYYY-MM-DD' or 'YYYY/MM/DD'
    return isValidDayMonthYear(
      Number(yearFirstMatch[1]),
      Number(yearFirstMatch[3]),
      Number(yearFirstMatch[4]),
    );
  }

  const yearLastMatch: RegExpExecArray | null =
    /^(\d{2})([-/])(\d{2})\2(\d{4})$/.exec(value);

  if (yearLastMatch) {
    const first: number = Number(yearLastMatch[1]);
    const second: number = Number(yearLastMatch[3]);
    const year: number = Number(yearLastMatch[4]);

    // 'MM/DD/YYYY' (US) or 'DD/MM/YYYY' (BR/EU)
    return (
      isValidDayMonthYear(year, first, second) ||
      isValidDayMonthYear(year, second, first)
    );
  }

  const monthNameMatch: RegExpExecArray | null =
    /^([A-Za-z]+) (\d{1,2}), (\d{4})$/.exec(value);

  if (monthNameMatch) {
    // 'MMMM D, YYYY' or 'MMM D, YYYY'
    return isValidDayMonthYear(
      Number(monthNameMatch[3]),
      getMonthFromName(monthNameMatch[1]),
      Number(monthNameMatch[2]),
    );
  }

  return false;
}
export default isDate;
