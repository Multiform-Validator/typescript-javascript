/**
 * @example isCEP('12345-678');
 * @example isCEP('12345678');
 * @example isCEP('12.345-678');
 */
function isCEP(cep: string): boolean {
  if (typeof cep !== "string") {
    throw new TypeError("Input value must be a string.");
  }

  // Aceita 12345678, 12345-678 e 12.345-678
  const cepRegex: RegExp = /^\d{2}\.?\d{3}-?\d{3}$/;

  return cepRegex.test(cep.trim());
}
export default isCEP;
