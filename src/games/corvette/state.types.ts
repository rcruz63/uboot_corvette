import type { Direction, Hex } from '../../engine/hex';
import type { GameEvent } from '../../engine';
import type { CrewRole, GameData } from './data/data.types';

// Modelo del estado de Lone Corvette (componentes.es.md §3). Todo es inmutable y serializable
// salvo `data`, que se vuelve a cargar de los datos protegidos al restaurar una partida.

/** Fases del turno (p. 9): 1 Detección, 2 Mercantes, 3 Corvette, 4 U-Boats, 5 Heinkel, 6 Sucesos. */
export type Phase =
  | 'setup'
  | 'detection'
  | 'merchants'
  | 'corvette'
  | 'uboats'
  | 'heinkel'
  | 'events'
  | 'ended';

export type { CrewRole };
export type DetectionLevel = 1 | 2 | 3;

export interface Corvette {
  readonly hex: Hex;
  readonly facing: Direction;
  /** Daños de casco 0-3 (p. 16): 3 = hundida. */
  readonly hull: number;
  readonly engineDamaged: boolean;
  readonly gunDamaged: boolean;
  /** Cañones antiaéreos 1 y 2: true = dañado. */
  readonly aaDamaged: readonly [boolean, boolean];
  /** true = vivo. */
  readonly crew: Readonly<Record<CrewRole, boolean>>;
}

export interface Merchant {
  readonly id: string;
  readonly hex: Hex;
  readonly facing: Direction;
  /** Puntos de casco 1-3 (p. 11). */
  readonly hp: number;
  readonly route: readonly Hex[];
  readonly routeIndex: number;
  readonly exitFacing: Direction;
}

export interface UBoat {
  readonly id: string;
  readonly hex: Hex;
  readonly dl: DetectionLevel;
  readonly damaged: boolean;
  /** Solo un DL3 dañado puede estar en superficie (p. 8). */
  readonly surfaced: boolean;
}

export interface Heinkel {
  readonly id: string;
  readonly hex: Hex;
  readonly facing: Direction;
}

/** Decisión que el libro deja al jugador en mitad de la fase de detección (p. 9). */
export interface PendingChoice {
  readonly kind: 'detect';
  readonly candidates: readonly string[];
}

export interface GameState {
  readonly data: GameData;
  readonly seed: number;
  /** Tiradas gastadas hasta ahora: con la semilla permite reanudar la secuencia. */
  readonly rollCount: number;
  readonly turn: number;
  readonly phase: Phase;
  readonly corvette: Corvette;
  readonly merchants: readonly Merchant[];
  /** Mercantes que ya salieron del mapa (para la victoria de escolta). */
  readonly escaped: number;
  readonly uboats: readonly UBoat[];
  readonly nextUboatNumber: number;
  /** U-Boats DL0 del track. */
  readonly dl0: number;
  readonly planes: readonly Heinkel[];
  readonly nextPlaneNumber: number;
  readonly smoke: Hex | null;
  /** null hasta que se tiran los AP del turno. */
  readonly ap: number | null;
  /** Ya se puso humo este turno: tras ponerlo no se puede hacer nada más (p. 14). */
  readonly smokeUsed: boolean;
  /** Misión 4: tripulación del destructor recogida (p. 32). */
  readonly rescued: boolean;
  /** Dados de detección aún por resolver (4, 5, 6 en orden); null = sin tirar este turno. */
  readonly detectionQueue: readonly number[] | null;
  readonly pending: PendingChoice | null;
  readonly status: 'playing' | 'won' | 'lost';
  readonly endReason: string | null;
  readonly events: readonly GameEvent[];
}
