import type { Direction, Hex } from '../../engine/hex';
import type { GameEvent } from '../../engine';
import type { Depth, GameData, ShipKind } from './data/data.types';

// Modelo del estado de Lone U-Boat (componentes.es.md §2). Todo es inmutable y serializable
// salvo `data`, que se vuelve a cargar de los datos protegidos al restaurar una partida.

/** Fases del turno (p. 9): 1 U-Boat, 2 Mercantes, 3 Detección, 4 Escoltas, 5 B24, 6 Sucesos. */
export type Phase =
  | 'setup'
  | 'uboat'
  | 'merchants'
  | 'detection'
  | 'escorts'
  | 'bombers'
  | 'events'
  | 'ended';

export type TubeState = 'loaded' | 'empty' | 'damaged';
export type CrewRole = 'captain' | 'sonar' | 'engineer' | 'weapons' | 'lookout' | 'medic';
export type DetectionLevel = 0 | 1 | 2 | 3;

export interface Submarine {
  readonly hex: Hex;
  readonly facing: Direction;
  readonly depth: Depth;
  /** Marcas de casco 0-4 (p. 16, 25): 4 = destruido. */
  readonly hull: number;
  /** Tubos 1-4 delanteros y 5 trasero, en ese orden. */
  readonly tubes: readonly TubeState[];
  readonly engineDamaged: boolean;
  readonly flakDamaged: boolean;
  readonly deckGunDamaged: boolean;
  /** true = vivo. */
  readonly crew: Readonly<Record<CrewRole, boolean>>;
}

export interface Ship {
  readonly id: string;
  readonly kind: ShipKind;
  readonly hex: Hex;
  readonly facing: Direction;
  readonly damaged: boolean;
  /** Solo mercantes: línea de puntos y posición actual en ella. */
  readonly route: readonly Hex[];
  readonly routeIndex: number;
}

export interface Plane {
  readonly id: string;
  readonly hex: Hex;
  readonly facing: Direction;
}

/** Escolta pendiente de activar en la fase 4, con su distancia al inicio de la fase (p. 15). */
export interface EscortSlot {
  readonly id: string;
  readonly distance: number;
}

/** Decisión que el libro deja al jugador en mitad de una fase automática (dudas nº 4). */
export interface PendingChoice {
  readonly kind: 'escortOrder';
  readonly candidates: readonly string[];
}

export interface GameState {
  readonly data: GameData;
  readonly seed: number;
  /** Tiradas gastadas hasta ahora: con la semilla permite reanudar la secuencia. */
  readonly rollCount: number;
  readonly turn: number;
  readonly phase: Phase;
  readonly sub: Submarine;
  readonly ships: readonly Ship[];
  readonly planes: readonly Plane[];
  readonly nextPlaneNumber: number;
  readonly detection: DetectionLevel;
  /** null hasta que se tiran los AP del turno. */
  readonly ap: number | null;
  /** Forced Dive del turno anterior: -2 AP este turno (p. 16). */
  readonly forcedDivePenalty: boolean;
  /** Ya se cambió de profundidad este turno (p. 10). */
  readonly depthChanged: boolean;
  /** Misiones especiales: ya estuvo en superficie en el hex X (p. 28, 38). */
  readonly targetReached: boolean;
  readonly escortQueue: readonly EscortSlot[] | null;
  readonly pending: PendingChoice | null;
  readonly status: 'playing' | 'won' | 'lost';
  readonly endReason: string | null;
  readonly events: readonly GameEvent[];
}
