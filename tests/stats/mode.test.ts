import { describe, expect, it } from 'vitest';
import { mode } from '../../src/modules/stats/index';

describe('mode', () => {
  it('возвращает самое частое число', () => {
    expect(mode([1, 2, 2, 3])).toBe(2);
  });

  it('при равенстве частот берёт меньшее', () => {
    expect(mode([3, 3, 1, 1])).toBe(1);
    expect(mode([1, 1, 3, 3])).toBe(1);
  });

  it('сравнивает числа численно', () => {
    expect(mode([10, 9])).toBe(9);
    expect(mode([-1, -2])).toBe(-2);
  });

  it('обрабатывает один элемент и пустой массив', () => {
    expect(mode([5])).toBe(5);
    expect(mode([])).toBeNull();
  });

  it('не меняет входной массив', () => {
    const values = [3, 1, 3, 2];
    mode(values);
    expect(values).toEqual([3, 1, 3, 2]);
  });
});
