import { describe, expect, it } from 'vitest';
import { slugify } from '../../src/modules/text/index';

describe('slugify', () => {
  it('убирает пунктуацию и переводит в нижний регистр', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
  });

  it('схлопывает разделители и не оставляет дефисов по краям', () => {
    expect(slugify('  a--B  ')).toBe('a-b');
  });

  it('пустая строка даёт пустую строку', () => {
    expect(slugify('')).toBe('');
  });

  it('сохраняет цифры', () => {
    expect(slugify('Top 10 (2026)')).toBe('top-10-2026');
  });

  it('считает нелатинские символы разделителями', () => {
    expect(slugify('a привет b')).toBe('a-b');
  });
});
