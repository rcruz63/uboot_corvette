import type { Direction } from '../../engine/hex';
import type { Depth } from './data/data.types';

// Acciones que puede enviar la UI. Las tubos van ordenados de menor a mayor (1-5).

export type RepairTarget = 'engine' | 'flak' | 'deckGun' | 'tubes';

export type Action =
  | { readonly type: 'SETUP'; readonly facing: Direction; readonly depth: Depth }
  | { readonly type: 'MOVE' }
  | { readonly type: 'TURN'; readonly side: 'left' | 'right' }
  | { readonly type: 'CHANGE_DEPTH'; readonly way: 'up' | 'down' }
  | {
      readonly type: 'REPAIR';
      readonly target: RepairTarget;
      readonly tubes: readonly number[];
    }
  | { readonly type: 'FIRE_DECK_GUN'; readonly targetId: string }
  | { readonly type: 'LOAD_TORPS'; readonly tubes: readonly number[] }
  | {
      readonly type: 'FIRE_TORPS';
      readonly end: 'bow' | 'stern';
      readonly tubes: readonly number[];
    }
  | { readonly type: 'CHOOSE_ESCORT'; readonly shipId: string }
  | { readonly type: 'END_PHASE' };
