// Tipos del mapa hexagonal. Los hexes son "flat-top" (arista plana arriba y abajo).

/** Coordenada axial (q = columna, r = fila desplazada). Es interna: la UI usa ids como "E5". */
export interface Hex {
  readonly q: number;
  readonly r: number;
}

/** Arista del hex: 1 N, 2 NE, 3 SE, 4 S, 5 SO, 6 NO (dudas.es.md nº 2; sentido horario). */
export type Direction = 1 | 2 | 3 | 4 | 5 | 6;

/** Tamaño del tablero rectangular de la misión: columnas A.. y filas 1.. dentro de cada columna. */
export interface BoardSize {
  readonly cols: number;
  readonly rows: number;
}
