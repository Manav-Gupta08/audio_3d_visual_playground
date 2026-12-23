import { expect, it } from 'vitest';
import { formatTimecode } from './time';

it.each([
  [0, '0:00'],
  [9.9, '0:09'],
  [61, '1:01'],
  [3600, '1:00:00'],
  [3725, '1:02:05'],
  [-4, '0:00'],
  [Number.NaN, '0:00'],
  [Number.POSITIVE_INFINITY, '0:00'],
])('formats %s as %s', (seconds, expected) => {
  expect(formatTimecode(seconds)).toBe(expected);
});
