import type { ManualQueue } from './dice.types';

/** Saca el primer valor de la cola; `undefined` si hay que pedirlo al jugador. */
export function takeManualValue(
  queue: ManualQueue,
): { queue: ManualQueue; value: number } | undefined {
  const [value, ...rest] = queue.values;
  if (value === undefined) return undefined;
  return { queue: { values: rest }, value };
}
