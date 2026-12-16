// PRNG mulberry32: pequeño, rápido y estable entre navegadores, así una semilla
// da la misma partida en cualquier máquina. No es criptográfico ni lo necesita.
export function mulberry32Step(state: number): { state: number; unit: number } {
  const next = (state + 0x6d2b79f5) >>> 0;
  let t = next;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { state: next, unit: ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
}
