import cnpjIsValid from "../../src/cnpjValidator";
import type { ValidateFunctions } from "../../src/types";

describe("cnpjIsValid function", () => {
  test("should validate a valid alphanumeric CNPJ with formatting", () => {
    const result: ValidateFunctions = cnpjIsValid("12.ABC.345/01DE-35");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid alphanumeric CNPJ without formatting", () => {
    const result: ValidateFunctions = cnpjIsValid("12ABC34501DE35");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid alphanumeric CNPJ with surrounding spaces", () => {
    const result: ValidateFunctions = cnpjIsValid(" 12.ABC.345/01DE-35 ");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid alphanumeric CNPJ with tab and newline surroundings", () => {
    const result: ValidateFunctions = cnpjIsValid("\t12.ABC.345/01DE-35\n");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid numeric CNPJ with formatting", () => {
    const result: ValidateFunctions = cnpjIsValid("04.252.011/0001-10");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid numeric CNPJ without formatting", () => {
    const result: ValidateFunctions = cnpjIsValid("11222333000181");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid numeric CNPJ with alternative formatting", () => {
    const result: ValidateFunctions = cnpjIsValid("69.228.768.0159-00");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid numeric CNPJ corrected from legacy fixture", () => {
    const result: ValidateFunctions = cnpjIsValid("72.501.263/0001-95");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid numeric CNPJ where the first verifier is 0", () => {
    const result: ValidateFunctions = cnpjIsValid("00000000000604");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should validate a valid numeric CNPJ with partial formatting", () => {
    const result: ValidateFunctions = cnpjIsValid("04252011/0001-10");
    expect(result.isValid).toBe(true);
    expect(result.errorMsg).toBeNull();
  });

  test("should invalidate a CNPJ with less than 14 characters", () => {
    const result: ValidateFunctions = cnpjIsValid("12.ABC.345/01DE-3");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ must have 14 characters");
  });

  test("should invalidate a CNPJ with more than 14 characters", () => {
    const result: ValidateFunctions = cnpjIsValid("12.ABC.345/01DE-350");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ must have 14 characters");
  });

  test("should invalidate a CNPJ with less than 14 numeric digits", () => {
    const result: ValidateFunctions = cnpjIsValid("123456789012");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ must have 14 characters");
  });

  test("should invalidate a CNPJ with embedded whitespace", () => {
    const result: ValidateFunctions = cnpjIsValid("12.ABC.345/01 DE-35");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ must have 14 characters");
  });

  test("should invalidate a CNPJ with only whitespace", () => {
    const result: ValidateFunctions = cnpjIsValid("   ");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ must have 14 characters");
  });

  test("should invalidate a alphanumeric CNPJ with invalid checksum", () => {
    const result: ValidateFunctions = cnpjIsValid("12ABC34501DE34");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a numeric CNPJ with invalid checksum", () => {
    const result: ValidateFunctions = cnpjIsValid("12.345.678/0001-91");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a numeric CNPJ with invalid verifier digits", () => {
    const result: ValidateFunctions = cnpjIsValid("12.345.678/0001-00");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a numeric CNPJ from legacy fixture", () => {
    const result: ValidateFunctions = cnpjIsValid("72.501.263/0001-40");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a CNPJ with lowercase letters", () => {
    const result: ValidateFunctions = cnpjIsValid("12abc34501DE35");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a CNPJ with letter as check digit", () => {
    const result: ValidateFunctions = cnpjIsValid("12ABC34501DEA5");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a numeric CNPJ with letter as check digit", () => {
    const result: ValidateFunctions = cnpjIsValid("72.501.263/0001-4A");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a CNPJ with unsupported character", () => {
    const result: ValidateFunctions = cnpjIsValid("12ABC34501D@35");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a CNPJ with only zeroes", () => {
    const result: ValidateFunctions = cnpjIsValid("00000000000000");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a formatted CNPJ with only zeroes", () => {
    const result: ValidateFunctions = cnpjIsValid("00.000.000/0000-00");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate a CNPJ with all digits repeated", () => {
    const result: ValidateFunctions = cnpjIsValid("11.111.111/1111-11");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should invalidate an empty CNPJ", () => {
    const result: ValidateFunctions = cnpjIsValid("");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ invalid");
  });

  test("should accept a valid numeric CNPJ when cnpjVersion is v1", () => {
    expect(cnpjIsValid("04.252.011/0001-10", null, "v1").isValid).toBe(true);
  });

  test("should reject a valid alphanumeric CNPJ when cnpjVersion is v1", () => {
    const result: ValidateFunctions = cnpjIsValid(
      "12.ABC.345/01DE-35",
      null,
      "v1",
    );
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should reject a CNPJ with only zeroes when cnpjVersion is v1", () => {
    expect(cnpjIsValid("00000000000000", null, "v1").isValid).toBe(false);
  });

  test("should accept numeric and alphanumeric CNPJs when cnpjVersion is v2", () => {
    expect(cnpjIsValid("04.252.011/0001-10", null, "v2").isValid).toBe(true);
    expect(cnpjIsValid("12.ABC.345/01DE-35", null, "v2").isValid).toBe(true);
  });

  test("should throw an error if input is not a string", () => {
    expect(() => {
      cnpjIsValid(12345678901234 as unknown as string);
    }).toThrow("The input should be a string.");
  });

  test("should throw an error if errorMsg is not an array", () => {
    expect(() => {
      cnpjIsValid("04.252.011/0001-10", "error message" as unknown as string[]);
    }).toThrow("Must be an Array");
  });

  test("should throw an error if errorMsg contains non-string values", () => {
    expect(() => {
      cnpjIsValid("04.252.011/0001-10", [
        123,
        "error message",
      ] as unknown as string[]);
    }).toThrow(
      "All values within the array must be strings or null/undefined.",
    );
  });

  test("should return custom error messages", () => {
    const msgs: string[] = [
      "Custom invalid message",
      "Custom length message",
      "Custom not valid message",
    ];
    expect(cnpjIsValid("", msgs).errorMsg).toBe("Custom invalid message");
    expect(cnpjIsValid("123", msgs).errorMsg).toBe("Custom length message");
    expect(cnpjIsValid("12.345.678/0001-91", msgs).errorMsg).toBe(
      "Custom not valid message",
    );
  });

  test("should fall back to default messages for null entries", () => {
    const result: ValidateFunctions = cnpjIsValid("12.345.678/0001-91", [
      "etc",
      null,
    ]);
    expect(result.errorMsg).toBe("CNPJ is not valid");
  });

  test("should return default error messages when errorMsg is null", () => {
    expect(cnpjIsValid("12.345.678/0001-91", null).errorMsg).toBe(
      "CNPJ is not valid",
    );
    expect(cnpjIsValid("123", null).errorMsg).toBe(
      "CNPJ must have 14 characters",
    );
  });
});
