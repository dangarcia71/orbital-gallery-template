/** A project occupies one slot only, including collections with just 1–3 items. */
export function carouselPositions(count: number, current: number) {
  if (count < 1) return [];
  const active = ((current % count) + count) % count;
  return Array.from({ length: count }, (_, index) => {
    const distance = (index - active + count) % count;
    if (distance === 0) return 'current';
    if (distance === 1) return 'next';
    if (distance === count - 1) return 'previous';
    return 'away';
  });
}
