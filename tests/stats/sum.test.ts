import { describe, expect, it } from 'vitest';
import { sum } from '../../src/modules/stats/index';

describe('sum', () => {
  it.each([
    [[1, 2, 3], 6],
    [[], 0],
    [[-1, 1], 0],
    [[5], 5],
  ])('sum(%j) = %d', (values, expected) => {
    expect(sum(values)).toBe(expected);
  });
});
