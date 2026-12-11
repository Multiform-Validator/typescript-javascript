/**
 * @example isPort('80'); // true
 * @example isPort(443); // true
 * @example isPort('65535'); // true
 * @example isPort(0); // false (port number must be greater than 0)
 * @example isPort('65536'); // false (port number must be less than or equal to 65535)
 * @example isPort('Hello'); // false (not a valid port number)
 * @example isPort('80abc'); // false (not a valid port number)
 * @example isPort(80.5); // false (port number must be an integer)
 * @description Values can be passed as a string or a number
 * @returns true or false
 */
function isPort(value: string | number): boolean {
  if (typeof value !== "string" && typeof value !== "number") {
    throw new TypeError("Input value must be a string or a number.");
  }

  let portNumber: number;

  if (typeof value === "string") {
    const trimmedValue: string = value.trim();

    // Apenas digitos: rejeita "80abc", "1.5", "-1", "0x50" etc.
    if (!/^\d{1,5}$/.test(trimmedValue)) {
      return false;
    }

    portNumber = Number(trimmedValue);
  } else {
    portNumber = value;
  }

  return Number.isInteger(portNumber) && portNumber >= 1 && portNumber <= 65535;
}

export default isPort;
