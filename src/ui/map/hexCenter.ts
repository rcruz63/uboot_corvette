import { HEX_HEIGHT, HEX_SIZE, MARGIN } from './mapConstants';

/**
 * Centro del hex "E5" en el dibujo. Columnas A, B, C...; las columnas impares (B, D...) quedan
 * medio hex más abajo, igual que en el mapa del libro (parseHexId del motor).
 */
export function hexCenter(id: string): { x: number; y: number } {
  const col = id.charCodeAt(0) - 65;
  const row = Number(id.slice(1));
  return {
    x: MARGIN + HEX_SIZE + col * 1.5 * HEX_SIZE,
    y: MARGIN + HEX_HEIGHT / 2 + (row - 1) * HEX_HEIGHT + (col % 2) * (HEX_HEIGHT / 2),
  };
}
