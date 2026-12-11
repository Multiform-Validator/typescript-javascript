/**
 * @example isMD5('d41d8cd98f00b204e9800998ecf8427e'); // true
 * @example isMD5('6df23dc03f9b54cc38a0fc1483df6e21'); // true
 * @example isMD5('Hello'); // false (not a valid MD5 hash)
 * @example isMD5('zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz'); // false (not hexadecimal)
 * @example isMD5('d41d8cd98f00b204e9800998ecf8427e123'); // false (too long)
 * @description Checks if the value has the format of an MD5 hash:
 * exactly 32 hexadecimal characters (case-insensitive).
 * Leading and trailing whitespace is ignored.
 * @returns true or false
 */
function isMD5(value: string): boolean {
  if (typeof value !== "string") {
    throw new TypeError("Input value must be a string.");
  }

  const md5Regex: RegExp = /^[0-9a-f]{32}$/i;

  return md5Regex.test(value.trim());
}

export default isMD5;
