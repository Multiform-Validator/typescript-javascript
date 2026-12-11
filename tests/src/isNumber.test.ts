// Testes para isNumber
import isNumber from "../../src/isNumber";

describe("isNumber", () => {
  it("should return true when the input is a valid string of number", () => {
    const result: boolean = isNumber("123");
    expect(result).toBe(true);
  });

  it("should return true when the input is a valid number", () => {
    const result: boolean = isNumber(123);
    expect(result).toBe(true);
  });

  it("should return false when the input is not a valid number", () => {
    const result: boolean = isNumber("abc");
    expect(result).toBe(false);
  });

  it("should return false when the input is an array", () => {
    const result: boolean = isNumber([]);
    expect(result).toBe(false);
  });

  it("should return false when the input is an object", () => {
    const result: boolean = isNumber({});
    expect(result).toBe(false);
  });

  it("should return false when the input is a boolean", () => {
    const result: boolean = isNumber(true);
    expect(result).toBe(false);
  });

  it("should return false when the input is empty", () => {
    const result: boolean = isNumber("");
    expect(result).toBe(false);
  });

  it("should return true for valid numeric strings", () => {
    expect(isNumber("-1.5")).toBe(true);
    expect(isNumber("+42")).toBe(true);
    expect(isNumber(".5")).toBe(true);
    expect(isNumber("1e3")).toBe(true);
    expect(isNumber(" 10 ")).toBe(true);
  });

  it("should return false for strings that only start with a number", () => {
    expect(isNumber("12abc")).toBe(false);
    expect(isNumber("1.2.3")).toBe(false);
    expect(isNumber("1 2")).toBe(false);
  });

  it("should return false for whitespace, hexadecimal and infinite strings", () => {
    expect(isNumber("   ")).toBe(false);
    expect(isNumber("0x10")).toBe(false);
    expect(isNumber("Infinity")).toBe(false);
    expect(isNumber("1e999")).toBe(false);
  });

  it("should return false for non-finite numbers", () => {
    expect(isNumber(NaN)).toBe(false);
    expect(isNumber(Infinity)).toBe(false);
  });
});
