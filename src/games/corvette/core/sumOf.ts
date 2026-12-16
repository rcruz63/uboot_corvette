/** Suma de una lista de dados. */
export function sumOf(values: readonly number[]): number {
  return values.reduce((a, b) => a + b, 0);
}
