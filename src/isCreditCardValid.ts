/**
 * @example isCreditCardValid('6062 8226 8644 9791');
 * @example isCreditCardValid('6062822686449791');
 * @description Values have to be passed as a string.
 *
 * Only digits, spaces and hyphens are accepted. The number must have
 * between 12 and 19 digits and pass the Luhn checksum.
 * @returns return true or false
 */
function isCreditCardValid(cardNumber: string): boolean {
  if (typeof cardNumber !== "string") {
    throw new TypeError("The input should be a string.");
  }

  // Apenas digitos, espacos e hifens sao permitidos
  if (!/^[\d\s-]+$/.test(cardNumber)) {
    return false;
  }

  const digits: number[] = cardNumber.replace(/\D/g, "").split("").map(Number);

  // Numeros de cartao (PAN) tem entre 12 e 19 digitos
  if (digits.length < 12 || digits.length > 19) {
    return false;
  }

  // Rejeita numeros com todos os digitos iguais (ex: 0000 0000 0000 0000)
  if (digits.every((digit: number) => digit === digits[0])) {
    return false;
  }

  // Algoritmo de Luhn
  let sum: number = 0;
  let isEven: boolean = false;
  for (let i: number = digits.length - 1; i >= 0; i -= 1) {
    let digit: number = digits[i];
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}
export default isCreditCardValid;
