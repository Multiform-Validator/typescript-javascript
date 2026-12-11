import validateName from "../../src/validateName";
import type { ValidateFunctions } from "../../src/types";

describe("validateName", () => {
  it("should return isValid as true for valid names", () => {
    const result: ValidateFunctions = validateName("John");
    expect(result.isValid).toBe(true);
  });

  it("should return false if the name is empty", () => {
    const result: ValidateFunctions = validateName("");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name cannot be empty");
  });

  it("should return isValid as false for names with numbers", () => {
    const result: ValidateFunctions = validateName("John123");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name cannot contain numbers");
  });

  it("should reject a name with the same letter three times in a row", () => {
    expect(validateName("Johnnn").errorMsg).toBe("This name is not valid");
    expect(validateName("aaa").errorMsg).toBe("This name is not valid");
  });

  it("should reject repeated letters regardless of case", () => {
    expect(validateName("Aaa").errorMsg).toBe("This name is not valid");
    expect(validateName("JohNNn").errorMsg).toBe("This name is not valid");
  });

  it("should reject the same accented letter three times in NFC and NFD", () => {
    expect(validateName("Joééé".normalize("NFC")).errorMsg).toBe(
      "This name is not valid",
    );
    expect(validateName("Joééé".normalize("NFD")).errorMsg).toBe(
      "This name is not valid",
    );
  });

  it("should accept real names with double letters", () => {
    expect(validateName("Llewellyn").isValid).toBe(true);
    expect(validateName("Isaac").isValid).toBe(true);
    expect(validateName("Aaron").isValid).toBe(true);
  });

  it("should throw an error if maxLength or minLength less than 1", () => {
    expect(() => validateName("John", { minLength: 0, maxLength: 20 })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
    expect(() => validateName("John", { minLength: 1, maxLength: 0 })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
  });

  it("should throw an error if minLength is greater than maxLength", () => {
    expect(() => validateName("John", { minLength: 20, maxLength: 1 })).toThrow(
      "minLength cannot be greater than maxLength",
    );
  });

  it("should return isValid as false for names with special characters", () => {
    const result: ValidateFunctions = validateName("John@");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name cannot contain special characters");
  });

  it("should return isValid as false for names that are too long", () => {
    const result: ValidateFunctions = validateName(
      "JohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohn",
    );
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name too big, try again");
  });

  it("should throw an error for non-string inputs", () => {
    expect(() => validateName(123 as unknown as string)).toThrow(
      "The input should be a string.",
    );
  });

  it("should throw an error for invalid errorMsg array", () => {
    expect(() =>
      validateName("John", {
        minLength: 1,
        maxLength: 20,
        errorMsg: [123 as unknown as string],
      }),
    ).toThrow("All values within the array must be strings or null/undefined.");
  });

  it("should return true for valid names with custom min and max length", () => {
    const result: ValidateFunctions = validateName("John", {
      minLength: 1,
      maxLength: 20,
    });
    expect(result.isValid).toBe(true);
  });

  it("should return false for names that are too short", () => {
    const result: ValidateFunctions = validateName("J", {
      minLength: 2,
      maxLength: 20,
    });
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name too short");
  });

  it("should return false for names that are too long", () => {
    const result: ValidateFunctions = validateName(
      "JohnJohnJohnJohnJohnJohnJohnJohnJohnJohn",
      { minLength: 2, maxLength: 20 },
    );
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name too big, try again");
  });

  it("Should return true for a valid name Peter, Pedro, or Gabriel", () => {
    const result1: ValidateFunctions = validateName("Peter");
    const result2: ValidateFunctions = validateName("Pedro");
    const result3: ValidateFunctions = validateName("Gabriel");
    expect(result1.isValid).toBe(true);
    expect(result2.isValid).toBe(true);
    expect(result3.isValid).toBe(true);
  });

  it("should throw an error when errorMsg not be an Array or null", () => {
    expect(() =>
      validateName("John", {
        minLength: 1,
        maxLength: 20,
        errorMsg: "error" as unknown as string[],
      }),
    ).toThrow("errorMsg must be an Array or null");
  });

  it("should validate names with accents, hyphens, apostrophes and spaces", () => {
    expect(validateName("José").isValid).toBe(true);
    expect(validateName("João").isValid).toBe(true);
    expect(validateName("Müller").isValid).toBe(true);
    expect(validateName("Ana-Maria").isValid).toBe(true);
    expect(validateName("Ana Maria").isValid).toBe(true);
    expect(validateName("D'Ávila").isValid).toBe(true);
    expect(validateName("Zoë").isValid).toBe(true);
  });

  it("should invalidate a name with underscore", () => {
    const result: ValidateFunctions = validateName("Jo_ao");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name cannot contain special characters");
  });

  it("should invalidate a name with separators at the edges or repeated", () => {
    expect(validateName("-Ana").errorMsg).toBe("This name is not valid");
    expect(validateName("Ana-").errorMsg).toBe("This name is not valid");
    expect(validateName("Ana--Maria").errorMsg).toBe("This name is not valid");
    expect(validateName("Ana  Maria").errorMsg).toBe("This name is not valid");
    expect(validateName("'").errorMsg).toBe("This name is not valid");
  });

  it("should give the same result for NFC and NFD input", () => {
    const nfc: string = "Joéé".normalize("NFC");
    const nfd: string = "Joéé".normalize("NFD");
    expect(validateName(nfc)).toEqual(validateName(nfd));
    expect(
      validateName("José".normalize("NFD"), { maxLength: 4 }).isValid,
    ).toBe(true);
  });

  it("should reject whitespace other than a single space between words", () => {
    expect(validateName("Ana\tMaria").errorMsg).toBe(
      "Name cannot contain special characters",
    );
    expect(validateName("Ana\nMaria").errorMsg).toBe(
      "Name cannot contain special characters",
    );
    expect(validateName("Ana\u00a0Maria").errorMsg).toBe(
      "Name cannot contain special characters",
    );
    expect(validateName("Ana\u2028Maria").errorMsg).toBe(
      "Name cannot contain special characters",
    );
  });

  it("should ignore surrounding spaces", () => {
    expect(validateName("  José  ").isValid).toBe(true);
    expect(validateName("José\n").isValid).toBe(true);
  });

  it("should return the empty message for whitespace-only input", () => {
    const result: ValidateFunctions = validateName("   ");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name cannot be empty");
  });

  it("should accept an empty value when isRequired is false", () => {
    expect(validateName("", { isRequired: false }).isValid).toBe(true);
    expect(validateName("   ", { isRequired: false }).isValid).toBe(true);
    expect(validateName("Jo5é", { isRequired: false }).isValid).toBe(false);
  });

  it("should return the too short message", () => {
    const result: ValidateFunctions = validateName("Jo", { minLength: 3 });
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Name too short");
  });

  it("should fall back to the default too short message with a custom errorMsg of 5 items", () => {
    const result: ValidateFunctions = validateName("Jo", {
      minLength: 3,
      errorMsg: ["a", "b", "c", "d", "e"],
    });
    expect(result.errorMsg).toBe("Name too short");
  });

  it("should count the length in code points", () => {
    expect(validateName("𝓙𝓸𝓱𝓷", { maxLength: 4 }).isValid).toBe(true);
  });

  it("should reject combining marks without a letter or stacked marks", () => {
    expect(validateName("\u0301John").errorMsg).toBe("This name is not valid");
    expect(validateName("John\u0301\u0301\u0301\u0301").errorMsg).toBe(
      "This name is not valid",
    );
  });

  it("should accept Vietnamese names with stacked accents", () => {
    expect(validateName("Nguyễn").isValid).toBe(true);
    expect(validateName("Nguye\u0302\u0303n").isValid).toBe(true);
  });

  it("should return the numbers message for non-ASCII digits", () => {
    expect(validateName("Jo٣n").errorMsg).toBe("Name cannot contain numbers");
  });

  it("should accept typographic hyphens", () => {
    expect(validateName("Mary–Kate").isValid).toBe(true);
    expect(validateName("Mary‐Kate").isValid).toBe(true);
  });

  it("should accept dots only after a word", () => {
    expect(validateName("St. John").isValid).toBe(true);
    expect(validateName("J. R. R.").isValid).toBe(true);
    expect(validateName("J.R.").isValid).toBe(true);
    expect(validateName(".John").errorMsg).toBe("This name is not valid");
    expect(validateName("John..").errorMsg).toBe("This name is not valid");
    expect(validateName("John .Doe").errorMsg).toBe("This name is not valid");
  });

  it("should throw when minLength or maxLength is not an integer", () => {
    expect(() => validateName("John", { minLength: NaN })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
    expect(() => validateName("John", { maxLength: NaN })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
    expect(() => validateName("John", { minLength: 1.5 })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
  });

  it("should accept long real names with the default maxLength of 50", () => {
    expect(validateName("Maria Aparecida Conceição").isValid).toBe(true);
    expect(
      validateName("Maria Aparecida da Conceição Gonçalves Albuquerque")
        .isValid,
    ).toBe(true);
    expect(
      validateName("Maria Aparecida da Conceição Gonçalves Albuquerques")
        .errorMsg,
    ).toBe("Name too big, try again");
  });
});
