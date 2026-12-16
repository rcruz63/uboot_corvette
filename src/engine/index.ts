// Punto de entrada público del motor común.
export type { Dice, SeededDice, SeededDiceState, ManualQueue } from './dice.types';
export { createSeededDice } from './createSeededDice';
export { createManualDice } from './createManualDice';
export { emptyManualQueue } from './emptyManualQueue';
export { enqueueManualValue } from './enqueueManualValue';
export { takeManualValue } from './takeManualValue';
export { DiceValueError } from './DiceValueError';
export { DiceRequestError } from './DiceRequestError';
export { lookupRange } from './lookupRange';
export type { RangeRow } from './lookupRange';
export type { GameEvent, RuleRef, RollRecord } from './event.types';
export type { ApplyResult, EngineError } from './result.types';
export type { GameRules } from './gameRules.types';
