// Resultado de aplicar una acción: estado nuevo o error de dominio tipado (nunca una excepción).

export interface EngineError {
  readonly code: 'illegal_action' | 'game_over' | 'invalid_state';
  readonly message: string;
}

export type ApplyResult<S> =
  | { readonly ok: true; readonly state: S }
  | { readonly ok: false; readonly error: EngineError };
