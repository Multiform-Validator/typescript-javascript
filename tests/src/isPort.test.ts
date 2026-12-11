// Testes para isPort
import isPort from "../../src/isPort";

describe("isPort", () => {
  it("should return true when the input is a valid port number", () => {
    const result: boolean = isPort("80");
    expect(result).toBe(true);
  });

  it("should return false when the input is not a valid port number", () => {
    const result: boolean = isPort("65536");
    expect(result).toBe(false);
  });

  it("should return false when the input is not a string or number", () => {
    expect(() => isPort(null as unknown as string)).toThrow(
      "Input value must be a string or a number.",
    );
  });

  it("should return true for valid port numbers as number", () => {
    expect(isPort(443)).toBe(true);
    expect(isPort(1)).toBe(true);
    expect(isPort(65535)).toBe(true);
  });

  it("should return false for port numbers out of range", () => {
    expect(isPort(0)).toBe(false);
    expect(isPort("0")).toBe(false);
    expect(isPort(65536)).toBe(false);
    expect(isPort(-1)).toBe(false);
  });

  it("should return true for a string with surrounding whitespace", () => {
    expect(isPort(" 8080 ")).toBe(true);
  });

  it("should return false for strings with non-digit characters", () => {
    expect(isPort("80abc")).toBe(false);
    expect(isPort("1.5")).toBe(false);
    expect(isPort("-1")).toBe(false);
    expect(isPort("0x50")).toBe(false);
    expect(isPort("")).toBe(false);
  });

  it("should return false for non-integer numbers", () => {
    expect(isPort(80.5)).toBe(false);
    expect(isPort(NaN)).toBe(false);
    expect(isPort(Infinity)).toBe(false);
  });
});
