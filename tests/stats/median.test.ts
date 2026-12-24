import { describe, expect, it } from 'vitest';
import { median } from '../../src/modules/stats/index';

describe('median', () => {
  it('берёт средний элемент при нечётной длине', () => {
    expect(median([3, 1, 2])).toBe(2);
  });

  it('усредняет два средних при чётной длине', () => {
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it('сравнивает числа по значению, а не как строки', () => {
    expect(median([10, 9, 100])).toBe(10);
  });

  it('возвращает null для пустого массива', () => {
    expect(median([])).toBeNull();
  });

  it('не меняет входной массив', () => {
    const values = [3, 1, 2];
    median(values);
    expect(values).toEqual([3, 1, 2]);
  });
});
