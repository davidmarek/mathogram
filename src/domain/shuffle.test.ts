import { describe, expect, it } from 'vitest';
import { shuffle } from './shuffle';

describe('shuffle', () => {
  it('returns a reordered copy with the same items', () => {
    const items = [1, 2, 3, 4];
    expect(shuffle(items, () => 0)).toEqual([2, 3, 4, 1]);
    expect(items).toEqual([1, 2, 3, 4]);
  });

  it.each([-0.1, 1, NaN])('rejects random value %s', (value) => {
    expect(() => shuffle([1, 2], () => value)).toThrow(RangeError);
  });
});
