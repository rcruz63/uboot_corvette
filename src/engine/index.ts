// Punto de entrada público del motor común.
export type { Dice, SeededDice, SeededDiceState, ManualQueue } from './dice.types';
export { createSeededDice } from './createSeededDice';
export { emptyManualQueue } from './emptyManualQueue';
export { enqueueManualValue } from './enqueueManualValue';
export { takeManualValue } from './takeManualValue';
export { DiceValueError } from './DiceValueError';
