/**
 * @example isTime('12:34'); // true
 * @example isTime('12:34 AM'); // true
 * @example isTime('23:59:59'); // true
 * @example isTime('12:34:56 PM'); // true
 * @example isTime('12:34:56 AM'); // true
 * @example isTime('12:34:56XM'); // false (invalid format)
 * @example isTime('25:00'); // false (invalid hour)
 * @example isTime('23:60'); // false (invalid minute)
 * @example isTime('23:59:61'); // false (invalid second)
 * @example isTime('13:00 PM'); // false (AM/PM requires hour between 1 and 12)
 * @example isTime('0:30 AM'); // false (AM/PM requires hour between 1 and 12)
 * @description Values have to be passed as a string in the format "hh:mm" or "hh:mm AM/PM" or "hh:mm:ss" or "hh:mm:ss AM/PM"
 */
function isTime(time: string): boolean {
  if (typeof time !== "string") {
    throw new TypeError("Input value must be a string.");
  }
  // 24-hour format: "hh:mm" or "hh:mm:ss" (00-23)
  const time24Regex: RegExp = /^(?:[01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;
  // 12-hour format: "hh:mm AM/PM" or "hh:mm:ss AM/PM" (1-12)
  const time12Regex: RegExp =
    /^(?:0?[1-9]|1[0-2]):[0-5]\d(?::[0-5]\d)? [AaPp][Mm]$/;

  return time24Regex.test(time) || time12Regex.test(time);
}
export default isTime;
