// Tipos de dados del motor. Todo resultado de azar entra por `Dice` (regla de oro).

/** Fuente de dados inyectada: el motor nunca decide una tirada por su cuenta. */
export interface Dice {
  /**
   * Devuelve un entero entre 1 y `sides`, ambos incluidos. `purpose` dice para qué se
   * tira ("necesito 1d6 para X"): los dados manuales lo usan para pedírselo al jugador.
   */
  roll(sides: number, purpose?: string): number;
}

/**
 * Estado serializable del generador con semilla. Se guarda con la partida
 * para que, al recargar, la secuencia de tiradas continúe exactamente igual.
 */
export interface SeededDiceState {
  readonly seed: number;
  readonly state: number;
  readonly rollCount: number;
}

export interface SeededDice extends Dice {
  /** Foto del estado actual, lista para guardar. */
  snapshot(): SeededDiceState;
}

/** Cola inmutable de valores que el jugador introduce a mano (tirada con dados reales). */
export interface ManualQueue {
  readonly values: readonly number[];
}
