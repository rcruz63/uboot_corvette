import type { Direction } from '../../engine/hex';

// Acciones que puede enviar la UI (p. 11-15). Los hexes se envían como id ("E5").

export type RepairTarget = 'gun' | 'engine' | 'aa1' | 'aa2';

export type Action =
  | { readonly type: 'SETUP'; readonly facing: Direction }
  | { readonly type: 'MOVE'; readonly turn: 'none' | 'left' | 'right' }
  | { readonly type: 'TURN'; readonly side: 'left' | 'right' }
  | { readonly type: 'DEPTH_CHARGE' }
  | { readonly type: 'FIRE_GUN'; readonly targetId: string }
  | { readonly type: 'DETECTION'; readonly level: 0 | 1 | 2; readonly targetId?: string }
  | { readonly type: 'REPAIR'; readonly target: RepairTarget }
  | { readonly type: 'FIRE_AA'; readonly targetId: string }
  | { readonly type: 'DEPLOY_SMOKE'; readonly hex: string }
  | { readonly type: 'CHOOSE_UBOAT'; readonly targetId: string }
  | { readonly type: 'END_PHASE' };
