/**
 * Semilla inicial de una partida nueva. Es la entrada de los dados con semilla (no una tirada):
 * a partir de aquí todas las tiradas salen de `Dice` y la partida se puede repetir.
 */
export function randomSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] ?? 1;
}
