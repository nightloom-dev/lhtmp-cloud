import { describe, expect, it } from "vitest";
import { median } from "../../src/probe/median";

describe("median", () => {
  it("returns null for an empty array", () => {
    expect(median([])).toBeNull();
  });

  it("returns the middle value for an odd length", () => {
    expect(median([10, 2, 3])).toBe(3);
  });

  it("averages the two middle values for an even length", () => {
    expect(median([4, 1, 10, 2])).toBe(3);
  });

  it("does not mutate the input", () => {
    const input = [3, 1, 2];
    median(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
