import { createSeededDice, emptyManualQueue } from '../../engine';
import type { DiceSetup } from './DiceSetup.types';

/** Dados nuevos de una partida: automáticos con semilla, cola manual vacía. */
export function createDiceSetup(seed: number): DiceSetup {
  return {
    mode: 'auto',
    seeded: createSeededDice(seed).snapshot(),
    queue: emptyManualQueue(),
  };
}
