export function isMaskCharacter(char: string): boolean {
  return char === "." || char === "/" || char === "-";
}

export function isDigit(char: string): boolean {
  return char >= "0" && char <= "9";
}

export function isUppercaseLetterOrDigit(char: string): boolean {
  return (char >= "A" && char <= "Z") || isDigit(char);
}
