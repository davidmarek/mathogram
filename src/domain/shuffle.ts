export function randomIndex(length: number, random: () => number): number {
  const value = random();
  if (!Number.isFinite(value) || value < 0 || value >= 1) {
    throw new RangeError('Random source must return a number in [0, 1).');
  }
  return Math.floor(value * length);
}

/** Returns a shuffled copy; every order is equally likely. */
export function shuffle<T>(
  items: readonly T[],
  random: () => number = Math.random,
): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = randomIndex(index + 1, random);
    const current = shuffled[index]!;
    shuffled[index] = shuffled[other]!;
    shuffled[other] = current;
  }
  return shuffled;
}
