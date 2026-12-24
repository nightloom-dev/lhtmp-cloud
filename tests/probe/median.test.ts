import { describe, expect, it } from 'vitest';
import { median } from '../../src/probe/median';

describe('median', () => {
  it('пустой массив — null', () => {
    expect(median([])).toBeNull();
  });

  it('нечётная длина — средний элемент', () => {
    expect(median([5, 1, 3])).toBe(3);
  });

  it('чётная длина — среднее двух средних', () => {
    expect(median([10, 1, 4, 2])).toBe(3);
  });

  it('не меняет входной массив', () => {
    const input = [3, 1, 2];
    median(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
