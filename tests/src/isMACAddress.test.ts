// Testes para isMacAddress
import isMacAddress from "../../src/isMACAddress";

describe("isMacAddress", () => {
  it("should return true when the input is a valid MAC address", () => {
    const result: boolean = isMacAddress("00:0a:95:9d:68:16");
    expect(result).toBe(true);
  });

  it("should return true when the input is a valid MAC address separated by hyphens", () => {
    const result: boolean = isMacAddress("00-1A-2B-3C-4D-5E");
    expect(result).toBe(true);
  });

  it("should return true when the input is a valid MAC address without separator", () => {
    const result: boolean = isMacAddress("001A2B3C4D5E");
    expect(result).toBe(true);
  });

  it("should return true when the input is a valid MAC address separated by dots", () => {
    const result: boolean = isMacAddress("001a.2b3c.4d5e");
    expect(result).toBe(true);
  });

  it("should return false when the input is not a valid MAC address", () => {
    const result: boolean = isMacAddress("00:0a:95:9d:68:1g");
    expect(result).toBe(false);
  });

  it("should return false when the input has non-hexadecimal groups", () => {
    const result: boolean = isMacAddress("zz:00:11:22:33:44:55");
    expect(result).toBe(false);
  });

  it("should return false when the input has extra characters", () => {
    expect(isMacAddress("001122334455-garbage")).toBe(false);
    expect(isMacAddress(" 00:11:22:33:44:55")).toBe(false);
  });

  it("should return false when the separators are mixed", () => {
    const result: boolean = isMacAddress("00:11-22:33:44:55");
    expect(result).toBe(false);
  });

  it("should return false when the groups have the wrong size", () => {
    expect(isMacAddress("0:11:22:33:44:555")).toBe(false);
    expect(isMacAddress("00:11:22:33:44")).toBe(false);
    expect(isMacAddress("001.122.334.455")).toBe(false);
  });

  it("should return false when the input is empty", () => {
    const result: boolean = isMacAddress("");
    expect(result).toBe(false);
  });

  it("should throw an error when the input is not a string", () => {
    expect(() => isMacAddress(12345678 as unknown as string)).toThrow(
      "The input should be a string.",
    );
  });
});
