/** Todas las combinaciones de `size` elementos (en el orden de `items`, sin repetir). */
export function combinations<T>(
  items: readonly T[],
  size: number,
): readonly (readonly T[])[] {
  if (size === 0) return [[]];
  const [head, ...rest] = items;
  if (head === undefined) return [];
  const withHead = combinations(rest, size - 1).map((tail) => [head, ...tail]);
  return [...withHead, ...combinations(rest, size)];
}
