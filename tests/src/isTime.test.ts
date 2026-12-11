import { isTime } from "../../index";

describe("isTime function", () => {
  test("should return true for valid time", () => {
    expect(isTime("12:30")).toBe(true);
    expect(isTime("23:59")).toBe(true);
  });

  test("should return false for invalid time", () => {
    expect(isTime("24:00")).toBe(false);
    expect(isTime("12:60")).toBe(false);
    expect(isTime("abc")).toBe(false);
  });

  it("should return false for invalid time", () => {
    expect(() => isTime(1 as unknown as string)).toThrow(
      "Input value must be a string.",
    );
  });

  it("should return false for invalid time", () => {
    expect(() => isTime(null as unknown as string)).toThrow(
      "Input value must be a string.",
    );
  });

  it("should return true for valid 12-hour times", () => {
    expect(isTime("12:34 AM")).toBe(true);
    expect(isTime("1:05 pm")).toBe(true);
    expect(isTime("12:34:56 PM")).toBe(true);
  });

  it("should return true for valid 24-hour times with seconds", () => {
    expect(isTime("00:00:00")).toBe(true);
    expect(isTime("23:59:59")).toBe(true);
  });

  it("should return false for 12-hour times with an hour outside 1-12", () => {
    expect(isTime("13:00 PM")).toBe(false);
    expect(isTime("0:30 AM")).toBe(false);
    expect(isTime("00:30 AM")).toBe(false);
  });

  it("should return false for invalid seconds or suffix", () => {
    expect(isTime("23:59:60")).toBe(false);
    expect(isTime("12:34:56XM")).toBe(false);
    expect(isTime("12:34AM")).toBe(false);
  });
});
