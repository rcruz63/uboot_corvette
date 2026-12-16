import type { ManualQueue, SeededDiceState } from '../../engine';

export type DiceMode = 'auto' | 'manual';

/** Todo lo que define los dados de una partida: se guarda con ella. */
export interface DiceSetup {
  readonly mode: DiceMode;
  readonly seeded: SeededDiceState;
  /** Valores tecleados por el jugador y aún sin gastar. */
  readonly queue: ManualQueue;
}

export interface DiceRequest {
  readonly sides: number;
  readonly purpose: string;
}

export type RunOutcome<T> =
  | { readonly kind: 'done'; readonly value: T; readonly dice: DiceSetup }
  | { readonly kind: 'need'; readonly request: DiceRequest };
