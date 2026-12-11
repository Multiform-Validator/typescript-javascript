import type { ValidateFunctions } from "../../src/types";
import validateSurname from "../../src/validateSurname";

describe("validateSurname", () => {
  it("validates surname with correct length", () => {
    const result: ValidateFunctions = validateSurname("Jackson", {
      minLength: 3,
      maxLength: 25,
    });
    expect(result).toEqual({ isValid: true, errorMsg: null });
  });

  it("returns error for empty surname", () => {
    const result: ValidateFunctions = validateSurname("");
    expect(result).toEqual({
      isValid: false,
      errorMsg: "Surname cannot be empty",
    });
  });

  it("returns error for surname with numbers", () => {
    const result: ValidateFunctions = validateSurname("Jack5on");
    expect(result).toEqual({
      isValid: false,
      errorMsg: "Surname cannot contain numbers",
    });
  });

  it("should return false if the surname is empty", () => {
    const result: ValidateFunctions = validateSurname("");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Surname cannot be empty");
  });

  it("should reject a surname with the same letter three times in a row", () => {
    expect(validateSurname("Johnnn").errorMsg).toBe(
      "This surname is not valid",
    );
    expect(validateSurname("aaa").errorMsg).toBe("This surname is not valid");
  });

  it("should reject repeated letters regardless of case", () => {
    expect(validateSurname("Aaa").errorMsg).toBe("This surname is not valid");
    expect(validateSurname("JohNNn").errorMsg).toBe(
      "This surname is not valid",
    );
  });

  it("should reject the same accented letter three times in NFC and NFD", () => {
    expect(validateSurname("Joééé".normalize("NFC")).errorMsg).toBe(
      "This surname is not valid",
    );
    expect(validateSurname("Joééé".normalize("NFD")).errorMsg).toBe(
      "This surname is not valid",
    );
  });

  it("should accept real surnames with double letters", () => {
    expect(validateSurname("Llewellyn").isValid).toBe(true);
    expect(validateSurname("Isaac").isValid).toBe(true);
    expect(validateSurname("Aaron").isValid).toBe(true);
  });

  it("should throw an error if maxLength or minLength less than 1", () => {
    expect(() =>
      validateSurname("John", { minLength: 0, maxLength: 20 }),
    ).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
    expect(() =>
      validateSurname("John", { minLength: 1, maxLength: 0 }),
    ).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
  });

  it("should throw an error if minLength is greater than maxLength", () => {
    expect(() =>
      validateSurname("John", { minLength: 20, maxLength: 1 }),
    ).toThrow("minLength cannot be greater than maxLength");
  });

  it("returns error for surname with special characters", () => {
    const result: ValidateFunctions = validateSurname("Jack$on");
    expect(result).toEqual({
      isValid: false,
      errorMsg: "Surname cannot contain special characters",
    });
  });

  it("returns the too short error for a short surname", () => {
    const result: ValidateFunctions = validateSurname("Ja", {
      minLength: 3,
      maxLength: 25,
    });
    expect(result).toEqual({
      isValid: false,
      errorMsg: "Surname too short",
    });
  });

  it("returns error for too long surname", () => {
    const result: ValidateFunctions = validateSurname(
      "JacksonJacksonJacksonJacksonJackson",
      {
        minLength: 3,
        maxLength: 25,
      },
    );
    expect(result).toEqual({
      isValid: false,
      errorMsg: "Surname too big, try again",
    });
  });

  it("throws error for invalid errorMsg parameter", () => {
    expect(() =>
      validateSurname("Jackson", {
        minLength: 3,
        maxLength: 25,
        errorMsg: [123 as unknown as string],
      }),
    ).toThrow("All values within the array must be strings or null/undefined.");
  });

  it("should return true for valid surnames with custom min and max length", () => {
    const result: ValidateFunctions = validateSurname("Jackson", {
      minLength: 1,
      maxLength: 20,
    });
    expect(result.isValid).toBe(true);
  });

  it("should return false for surnames that are too short", () => {
    const result: ValidateFunctions = validateSurname("J", {
      minLength: 2,
      maxLength: 20,
    });
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Surname too short");
  });

  it("should return false for surnames that are too long", () => {
    const result: ValidateFunctions = validateSurname(
      "JacksonJacksonJacksonJacksonJackson",
      {
        minLength: 2,
        maxLength: 20,
      },
    );
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Surname too big, try again");
  });

  it("Should return true for a valid surname Jackson, Johnson, or Smith", () => {
    const result1: ValidateFunctions = validateSurname("Jackson");
    const result2: ValidateFunctions = validateSurname("Johnson");
    const result3: ValidateFunctions = validateSurname("Smith");
    expect(result1.isValid).toBe(true);
    expect(result2.isValid).toBe(true);
    expect(result3.isValid).toBe(true);
  });

  it("should throw an error when errorMsg is not an array or null", () => {
    expect(() =>
      validateSurname("Johnson", {
        errorMsg: "Custom error" as unknown as (string | null)[],
      }),
    ).toThrow("errorMsg must be an Array or null");
  });

  it("should throw an error when the input is not a string", () => {
    expect(() => validateSurname(123 as unknown as string)).toThrow(
      "The input should be a string.",
    );
  });

  it("should validate surnames with accents, hyphens, apostrophes and spaces", () => {
    expect(validateSurname("Gonçalves").isValid).toBe(true);
    expect(validateSurname("Assunção").isValid).toBe(true);
    expect(validateSurname("O'Brien").isValid).toBe(true);
    expect(validateSurname("Santos-Silva").isValid).toBe(true);
    expect(validateSurname("da Silva").isValid).toBe(true);
    expect(validateSurname("D’Ávila").isValid).toBe(true);
    expect(validateSurname("Ñúñez").isValid).toBe(true);
  });

  it("should invalidate a surname with underscore", () => {
    const result: ValidateFunctions = validateSurname("Jo_ao");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Surname cannot contain special characters");
  });

  it("should invalidate a surname with separators at the edges or repeated", () => {
    expect(validateSurname("-Ana").errorMsg).toBe("This surname is not valid");
    expect(validateSurname("Ana-").errorMsg).toBe("This surname is not valid");
    expect(validateSurname("Ana--Maria").errorMsg).toBe(
      "This surname is not valid",
    );
    expect(validateSurname("Ana  Maria").errorMsg).toBe(
      "This surname is not valid",
    );
    expect(validateSurname("'").errorMsg).toBe("This surname is not valid");
  });

  it("should give the same result for NFC and NFD input", () => {
    const nfc: string = "Joéé".normalize("NFC");
    const nfd: string = "Joéé".normalize("NFD");
    expect(validateSurname(nfc)).toEqual(validateSurname(nfd));
    expect(
      validateSurname("José".normalize("NFD"), { maxLength: 4 }).isValid,
    ).toBe(true);
  });

  it("should reject whitespace other than a single space between words", () => {
    expect(validateSurname("Ana\tMaria").errorMsg).toBe(
      "Surname cannot contain special characters",
    );
    expect(validateSurname("Ana\nMaria").errorMsg).toBe(
      "Surname cannot contain special characters",
    );
    expect(validateSurname("Ana\u00a0Maria").errorMsg).toBe(
      "Surname cannot contain special characters",
    );
    expect(validateSurname("Ana\u2028Maria").errorMsg).toBe(
      "Surname cannot contain special characters",
    );
  });

  it("should ignore surrounding spaces", () => {
    expect(validateSurname("  José  ").isValid).toBe(true);
    expect(validateSurname("José\n").isValid).toBe(true);
  });

  it("should return the empty message for whitespace-only input", () => {
    const result: ValidateFunctions = validateSurname("   ");
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Surname cannot be empty");
  });

  it("should accept an empty value when isRequired is false", () => {
    expect(validateSurname("", { isRequired: false }).isValid).toBe(true);
    expect(validateSurname("   ", { isRequired: false }).isValid).toBe(true);
    expect(validateSurname("Jo5é", { isRequired: false }).isValid).toBe(false);
  });

  it("should return the too short message", () => {
    const result: ValidateFunctions = validateSurname("Jo", { minLength: 3 });
    expect(result.isValid).toBe(false);
    expect(result.errorMsg).toBe("Surname too short");
  });

  it("should fall back to the default too short message with a custom errorMsg of 5 items", () => {
    const result: ValidateFunctions = validateSurname("Jo", {
      minLength: 3,
      errorMsg: ["a", "b", "c", "d", "e"],
    });
    expect(result.errorMsg).toBe("Surname too short");
  });

  it("should count the length in code points", () => {
    expect(validateSurname("𝓙𝓸𝓱𝓷", { maxLength: 4 }).isValid).toBe(true);
  });

  it("should reject combining marks without a letter or stacked marks", () => {
    expect(validateSurname("\u0301John").errorMsg).toBe(
      "This surname is not valid",
    );
    expect(validateSurname("John\u0301\u0301\u0301\u0301").errorMsg).toBe(
      "This surname is not valid",
    );
  });

  it("should accept Vietnamese names with stacked accents", () => {
    expect(validateSurname("Nguyễn").isValid).toBe(true);
    expect(validateSurname("Nguye\u0302\u0303n").isValid).toBe(true);
  });

  it("should return the numbers message for non-ASCII digits", () => {
    expect(validateSurname("Jo٣n").errorMsg).toBe(
      "Surname cannot contain numbers",
    );
  });

  it("should accept typographic hyphens", () => {
    expect(validateSurname("Mary–Kate").isValid).toBe(true);
    expect(validateSurname("Mary‐Kate").isValid).toBe(true);
  });

  it("should accept dots only after a word", () => {
    expect(validateSurname("St. John").isValid).toBe(true);
    expect(validateSurname("J. R. R.").isValid).toBe(true);
    expect(validateSurname("J.R.").isValid).toBe(true);
    expect(validateSurname(".John").errorMsg).toBe("This surname is not valid");
    expect(validateSurname("John..").errorMsg).toBe(
      "This surname is not valid",
    );
    expect(validateSurname("John .Doe").errorMsg).toBe(
      "This surname is not valid",
    );
  });

  it("should throw when minLength or maxLength is not an integer", () => {
    expect(() => validateSurname("John", { minLength: NaN })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
    expect(() => validateSurname("John", { maxLength: NaN })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
    expect(() => validateSurname("John", { minLength: 1.5 })).toThrow(
      "maxLength or minLength must be a number and cannot be less than 1",
    );
  });

  it("should accept long real surnames with the default maxLength of 100", () => {
    expect(validateSurname("de Oliveira Albuquerque Cavalcanti").isValid).toBe(
      true,
    );
    expect(
      validateSurname(
        "de Oliveira Albuquerque Cavalcanti Pires de Mello Bragança Saxe-Coburgo e Gotha Orléans e Silva Neto",
      ).isValid,
    ).toBe(true);
    expect(
      validateSurname(
        "de Oliveira Albuquerque Cavalcanti Pires de Mello Bragança Saxe-Coburgo e Gotha Orléans e Silva Netos",
      ).errorMsg,
    ).toBe("Surname too big, try again");
  });
});
