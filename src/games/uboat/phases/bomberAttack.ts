import { lookupRange, type Dice } from '../../../engine';
import { hexDistance } from '../../../engine/hex';
import type { GameState, Plane } from '../state.types';
import { RULES } from '../ruleRefs';
import { addHullDamage } from '../core/addHullDamage';
import { logEvent } from '../core/logEvent';
import { rollDice } from '../core/rollDice';
import { damageUboat } from '../damage/damageUboat';

function withoutPlane(state: GameState, plane: Plane): GameState {
  return { ...state, planes: state.planes.filter((p) => p.id !== plane.id) };
}

function flakShoots(state: GameState, dice: Dice, plane: Plane): GameState | null {
  const { sub } = state;
  if (sub.depth !== 'surface' || sub.flakDamaged) return null;
  const { b24 } = state.data.tables;
  const needed = sub.crew.lookout ? b24.flakNeedsWithLookout : b24.flakNeeds;
  const roll = rollDice(state, dice, 2, 6, `Flak against ${plane.id}`);
  const total = roll.values.reduce((a, b) => a + b, 0);
  const text = `Flak needs ${needed}+: ${total >= needed ? `${plane.id} shot down` : 'miss'}`;
  const logged = logEvent(roll.state, RULES.bombers, text, roll.record);
  return total >= needed ? withoutPlane(logged, plane) : logged;
}

/**
 * Ataque del B24 (p. 22): solo con el U-Boat en Superficie o Periscopio a Rango 0-1. En
 * Superficie y con flak sano, 2d6 (8+, 7+ con Vigía) lo derriba. Si sobrevive, 1d6: 1-2 casco +2,
 * 3-4 tabla de daño, 5-6 falla.
 */
export function bomberAttack(state: GameState, dice: Dice, plane: Plane): GameState {
  const { sub } = state;
  if (sub.depth !== 'surface' && sub.depth !== 'periscope') return state;
  if (hexDistance(plane.hex, sub.hex) > 1) return state;
  const afterFlak = flakShoots(state, dice, plane) ?? state;
  if (afterFlak.planes.every((p) => p.id !== plane.id)) return afterFlak;
  const roll = rollDice(afterFlak, dice, 1, 6, `${plane.id} bombs`);
  const result = lookupRange(roll.state.data.tables.b24.attack, roll.values[0] as number);
  const logged = logEvent(
    roll.state,
    RULES.bombers,
    `${plane.id} attack: ${result}`,
    roll.record,
  );
  if (result === 'hull2') return addHullDamage(logged, 2);
  if (result === 'damageTable') return damageUboat(logged, dice, 'B24');
  return logged;
}
