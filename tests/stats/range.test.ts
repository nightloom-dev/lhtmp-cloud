import { describe, expect, it } from 'vitest';
import { range } from '../../src/modules/stats/index';

describe('range', () => {
  it('возвращает разность максимума и минимума', () => {
    expect(range([3, 1, 2])).toBe(2);
    expect(range([-5, 5])).toBe(10);
  });

  it('сравнивает числа, а не строки', () => {
    expect(range([10, 9])).toBe(1);
  });

  it('даёт 0 для одного элемента', () => {
    expect(range([7])).toBe(0);
  });

  it('даёт null для пустого массива', () => {
    expect(range([])).toBeNull();
  });

  it('не меняет входной массив', () => {
    const values = [3, 1, 2];
    range(values);
    expect(values).toEqual([3, 1, 2]);
  });
});
