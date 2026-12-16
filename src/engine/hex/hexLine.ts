import type { Hex } from './hex.types';
import { hexDistance } from './hexDistance';

function roundCube(x: number, y: number, z: number): Hex {
  let rx = Math.round(x);
  const ry = Math.round(y);
  let rz = Math.round(z);
  const dx = Math.abs(rx - x);
  const dy = Math.abs(ry - y);
  const dz = Math.abs(rz - z);
  if (dx > dy && dx > dz) rx = -ry - rz;
  else if (dy <= dz) rz = -rx - ry;
  return { q: rx + 0, r: rz + 0 };
}

/**
 * Hexes que cruza la recta de `a` a `b`, ambos incluidos. `nudge` (+1 o -1) empuja la recta un
 * pelo a un lado: así, cuando la línea corre por la arista de dos hexes, se pueden probar las
 * dos lecturas y elegir la más favorable (libro U-Boat p. 6-7).
 */
export function hexLine(a: Hex, b: Hex, nudge: 1 | -1): readonly Hex[] {
  const n = hexDistance(a, b);
  const eps = 1e-6 * nudge;
  const ax = a.q + eps;
  const az = a.r + eps * 2;
  const bx = b.q + eps;
  const bz = b.r + eps * 2;
  const cells: Hex[] = [];
  for (let i = 0; i <= n; i += 1) {
    const t = n === 0 ? 0 : i / n;
    const x = ax + (bx - ax) * t;
    const z = az + (bz - az) * t;
    cells.push(roundCube(x, -x - z, z));
  }
  return cells;
}
