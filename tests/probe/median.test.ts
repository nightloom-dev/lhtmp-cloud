import { describe, expect, it } from "vitest";
import { median } from "../../src/probe/median";

describe("median", () => {
  it("возвращает null для пустого массива", () => {
    expect(median([])).toBeNull();
  });

  it("берёт средний элемент при нечётной длине, сортируя как числа", () => {
    expect(median([10, 9, 1])).toBe(9);
  });

  it("берёт среднее двух средних при чётной длине", () => {
    expect(median([10, 1, 2, 5])).toBe(3.5);
  });

  it("не меняет входной массив", () => {
    const values = [3, 1, 2];
    median(values);
    expect(values).toEqual([3, 1, 2]);
  });
});
