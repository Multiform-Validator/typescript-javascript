import isMD5 from "../../src/isMD5";

describe("isMD5", () => {
  it("returns true for valid MD5 hash", () => {
    expect(isMD5("6df23dc03f9b54cc38a0fc1483df6e21")).toBe(true);
  });

  it("returns true for the MD5 hash of an empty string", () => {
    expect(isMD5("d41d8cd98f00b204e9800998ecf8427e")).toBe(true);
  });

  it("returns true for uppercase MD5 hash", () => {
    expect(isMD5("6DF23DC03F9B54CC38A0FC1483DF6E21")).toBe(true);
  });

  it("returns true for all zero hash", () => {
    expect(isMD5("00000000000000000000000000000000")).toBe(true);
  });

  it("returns true for MD5 hash with surrounding whitespace", () => {
    expect(isMD5("  6df23dc03f9b54cc38a0fc1483df6e21\n")).toBe(true);
  });

  it("returns false for non-MD5 string", () => {
    expect(isMD5("Hello")).toBe(false);
  });

  it("returns false for 32 non-hexadecimal characters", () => {
    expect(isMD5("z".repeat(32))).toBe(false);
  });

  it("returns false for 32 characters with one non-hexadecimal character", () => {
    expect(isMD5("6df23dc03f9b54cc38a0fc1483df6e2g")).toBe(false);
  });

  it("returns false for string with length not equal to 32", () => {
    expect(isMD5("d41d8cd98f00b204e9800998ecf8427e123")).toBe(false);
    expect(isMD5("d41d8cd98f00b204e9800998ecf8427")).toBe(false);
  });

  it("returns false for MD5 hash with embedded whitespace", () => {
    expect(isMD5("6df23dc03f9b54cc 38a0fc1483df6e21")).toBe(false);
  });

  it("returns false for non-string input", () => {
    expect(() => isMD5(123 as unknown as string)).toThrow(TypeError);
  });

  it("returns false for null or empty input", () => {
    expect(isMD5("")).toBe(false);
  });
});
