/** Fila de una tabla de dados: de `from` a `to` (ambos incluidos) el resultado es `result`. */
export interface RangeRow<T> {
  readonly from: number;
  readonly to: number;
  readonly result: T;
}

/** Busca la fila que contiene `value`. Falla si la tabla tiene un hueco (datos mal cargados). */
export function lookupRange<T>(rows: readonly RangeRow<T>[], value: number): T {
  const row = rows.find((r) => value >= r.from && value <= r.to);
  if (!row) throw new RangeError(`La tabla no cubre el valor ${value}`);
  return row.result;
}
