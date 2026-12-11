/**
 * @example isMACAddress('001A2B3C4D5E');
 * @example isMACAddress('00:1A:2B:3C:4D:5E');
 * @example isMACAddress('00-1A-2B-3C-4D-5E');
 * @example isMACAddress('001A.2B3C.4D5E');
 * @description Values have to be passed as a string.
 *
 * Accepted formats (case-insensitive):
 * - 12 hexadecimal characters without separator
 * - 6 groups of 2 separated by ':' or '-' (the same separator in all groups)
 * - 3 groups of 4 separated by '.'
 * @returns return true or false
 */
function isMACAddress(mac: string): boolean {
  // Verificar se o parâmetro é uma string
  if (typeof mac !== "string") {
    throw new TypeError("The input should be a string.");
  }

  const withoutSeparatorRegex: RegExp = /^[0-9A-F]{12}$/i;
  // O backreference \1 garante o mesmo separador em todos os grupos
  const colonOrHyphenRegex: RegExp =
    /^[0-9A-F]{2}([:-])(?:[0-9A-F]{2}\1){4}[0-9A-F]{2}$/i;
  const dotRegex: RegExp = /^[0-9A-F]{4}\.[0-9A-F]{4}\.[0-9A-F]{4}$/i;

  return (
    withoutSeparatorRegex.test(mac) ||
    colonOrHyphenRegex.test(mac) ||
    dotRegex.test(mac)
  );
}

export default isMACAddress;
