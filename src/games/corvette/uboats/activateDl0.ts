import {
  logEvent,
  lookupRange,
  pickAtRandom,
  rollDice,
  type Dice,
} from '../../../engine';
import type { GameState } from '../state.types';
import { RULES } from '../ruleRefs';
import { CORVETTE_ID } from '../core/shipViews';
import { spawnUboat } from '../core/spawnUboat';
import { damageShip } from '../damage/damageShip';
import { hexOfShip } from './hexOfShip';

function chooseTarget(
  state: GameState,
  dice: Dice,
  kind: string,
): ReturnType<typeof pickTarget> {
  if (kind === 'corvette' || state.merchants.length === 0)
    return { state, id: CORVETTE_ID };
  return pickTarget(state, dice);
}

function pickTarget(state: GameState, dice: Dice): { state: GameState; id: string } {
  const ids = state.merchants.map((m) => m.id);
  if (ids.length === 1) return { state, id: ids[0] as string };
  const pick = pickAtRandom(state, dice, ids, 'DL0 merchant target', RULES.randomChoice);
  return { state: pick.state, id: pick.choice };
}

/**
 * Un U-Boat del track DL0 (p. 20): 1d6; 5 golpea a la corbeta, 6 a un mercante (al azar; sin
 * mercantes, también a la corbeta). Luego 1d6 de impactos (1-4 = 1, 5-6 = 2), cada uno 2d6 de
 * daño. Si hubo impacto, el track baja 1 y sale un DL1 a 5 hexes del barco golpeado.
 */
export function activateDl0(state: GameState, dice: Dice): GameState {
  if (state.status !== 'playing') return state;
  const roll = rollDice(state, dice, 1, 6, 'DL0 U-Boat');
  const kind = lookupRange(roll.state.data.tables.dl0, roll.values[0] as number);
  const logged = logEvent(
    roll.state,
    RULES.uboatDl0,
    `DL0 roll ${roll.values[0]}: ${kind}`,
    roll.record,
  );
  if (kind === 'none') return logged;
  const target = chooseTarget(logged, dice, kind);
  const hitsRoll = rollDice(target.state, dice, 1, 6, 'DL0 number of hits');
  const hits = lookupRange(
    hitsRoll.state.data.tables.dl0Hits,
    hitsRoll.values[0] as number,
  );
  const text = `${target.id} is hit ${hits} time(s)`;
  const hurt = logEvent(hitsRoll.state, RULES.uboatDl0, text, hitsRoll.record);
  const origin = hexOfShip(hurt, target.id);
  const after = Array.from({ length: hits }).reduce<GameState>(
    (current) => damageShip(current, dice, target.id, 'DL0 U-Boat'),
    hurt,
  );
  if (after.status !== 'playing' || !origin) return after;
  return spawnUboat(after, dice, origin, 5, 'DL0 reappears');
}
