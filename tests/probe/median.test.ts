import { describe, expect, it } from "vitest";
import { median } from "../../src/probe/median";

describe("median", () => {
  it("возвращает null для пустого массива", () => {
    expect(median([])).toBeNull();
  });

  it("берёт средний элемент при нечётной длине", () => {
    expect(median([3, 1, 2])).toBe(2);
  });

  it("берёт среднее двух средних при чётной длине", () => {
    expect(median([10, 1, 4, 2])).toBe(3);
  });

  it("не меняет входной массив", () => {
    const input = [3, 1, 2];
    median(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
