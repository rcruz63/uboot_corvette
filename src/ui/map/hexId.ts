/** Todos los ids de la rejilla: columnas A.. y filas 1.. (p. 5 del libro). */
export function allHexIds(cols: number, rows: number): readonly string[] {
  const letters = Array.from({ length: cols }, (_, c) => String.fromCharCode(65 + c));
  return letters.flatMap((letter) =>
    Array.from({ length: rows }, (_, r) => `${letter}${r + 1}`),
  );
}
