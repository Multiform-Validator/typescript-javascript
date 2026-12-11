import isCEP from "../../src/isCEP";

describe("isCEP", () => {
  it("should return true when the input is a valid CEP", () => {
    const result: boolean = isCEP("12345-678");
    expect(result).toBe(true);
  });

  it("should return true when the input is a valid CEP without hyphen", () => {
    const result: boolean = isCEP("12345678");
    expect(result).toBe(true);
  });

  it("should return true when the input is a valid CEP with dot and hyphen", () => {
    const result: boolean = isCEP("12.345-678");
    expect(result).toBe(true);
  });

  it("should return false when the input is not a valid CEP", () => {
    const result: boolean = isCEP("1234567");
    expect(result).toBe(false);
  });

  it("should return false when the input is not a valid CEP", () => {
    const result: boolean = isCEP("123456789");
    expect(result).toBe(false);
  });

  it("should throw an error when the input is not a string", () => {
    expect(() => isCEP(12345678 as unknown as string)).toThrow(
      "Input value must be a string.",
    );
  });

  it("should return false when is not all numbers", () => {
    const result: boolean = isCEP("1234567aa");
    expect(result).toBe(false);
  });

  it("should return true when the input has surrounding whitespace", () => {
    const result: boolean = isCEP(" 12345-678 ");
    expect(result).toBe(true);
  });

  it("should return false when the input has letters even with 8 digits", () => {
    expect(isCEP("12a34567-8")).toBe(false);
    expect(isCEP("1234-5678")).toBe(false);
  });

  it("should return false when the mask is in the wrong position", () => {
    expect(isCEP("123-45678")).toBe(false);
    expect(isCEP("1234.5678")).toBe(false);
  });

  it("should return false when the input is empty", () => {
    expect(isCEP("")).toBe(false);
  });
});
