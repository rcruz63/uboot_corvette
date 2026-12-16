// Registro de eventos: cada tirada y cada regla aplicada queda escrita para el panel de la UI.

/** Referencia estable a una regla o tabla del libro (id propio + página impresa). */
export interface RuleRef {
  readonly id: string;
  readonly page: number;
}

/** Una tirada: qué dados, qué valores, para qué. */
export interface RollRecord {
  readonly sides: number;
  readonly values: readonly number[];
  readonly purpose: string;
}

export interface GameEvent {
  readonly seq: number;
  readonly turn: number;
  readonly phase: string;
  readonly rule: RuleRef;
  /** Presente cuando el evento nació de una tirada. */
  readonly roll?: RollRecord;
  /** Resultado legible para una persona (la UI puede sustituirlo por su catálogo de textos). */
  readonly result: string;
}
