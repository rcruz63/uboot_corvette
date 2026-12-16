import { describe, expect, it } from 'vitest';
import { legalActions } from '../../../src/games/corvette';
import { damageMerchant } from '../../../src/games/corvette/damage/damageMerchant';
import { merchantPhase } from '../../../src/games/corvette/phases/merchantPhase';
import { startNextTurn } from '../../../src/games/corvette/phases/startNextTurn';
import { act, dice, hasRealData, hex, mission, player, uboat } from './realData';
import type { GameState } from '../../../src/games/corvette';

// Victoria y derrota por misión (corvette-misiones.es.md, p. 26-45).
const canMove = (s: GameState) => legalActions(s).some((a) => a.type === 'MOVE');
const at = (s: GameState, id: string, facing: 1 | 2 | 3 | 4 | 5 | 6): GameState => ({
  ...s,
  corvette: { ...s.corvette, hex: hex(id), facing },
});

describe.skipIf(!hasRealData)('objetivos de las 10 misiones', () => {
  it('Misión 4: hay que acabar un turno en la X para poder salir desde el hex C', () => {
    const start = player(4, 3, { phase: 'corvette' });
    expect(canMove(at(start, 'A8', 4))).toBe(false);
    const onX = startNextTurn(at(start, 'F9', 1));
    expect(onX.rescued).toBe(true);
    const back = { ...at(onX, 'A8', 4), phase: 'corvette' as const, ap: 3 };
    expect(act(back, { type: 'MOVE', turn: 'none' }).status).toBe('won');
    expect(canMove(at(back, 'A7', 6))).toBe(false);
  });

  it('Misión 6: se gana al destruir el último U-Boat si el track está a 0 y no hay Heinkel', () => {
    const last = uboat('U1', 'F7', { damaged: true });
    const state = player(6, 4, { uboats: [last] });
    const withPlane = {
      ...state,
      planes: [{ id: 'H1', hex: hex('A4'), facing: 1 as const }],
    };
    expect(act(withPlane, { type: 'DEPTH_CHARGE' }, [6, 6, 6]).status).toBe('playing');
    expect(act(state, { type: 'DEPTH_CHARGE' }, [6, 6, 6]).status).toBe('won');
  });

  it('Misión 9: tras destruir a todos hay que salir por el borde desde el hex C', () => {
    const clear = player(9, 3, { planes: [] });
    expect(canMove(at(clear, 'D9', 4))).toBe(true);
    expect(canMove(at(clear, 'E10', 4))).toBe(false);
    const hunted = { ...clear, uboats: [uboat('U1', 'A5')] };
    expect(canMove(at(hunted, 'D9', 4))).toBe(false);
  });

  it('Misión 1: perder el mercante es derrota', () => {
    const base = mission(1);
    const hurt = { ...base, merchants: base.merchants.map((m) => ({ ...m, hp: 1 })) };
    const out = damageMerchant(hurt, dice(6, 6), 'M1', 'test');
    expect(out.status).toBe('lost');
  });

  it('Misión 3: hacen falta los dos mercantes fuera del mapa', () => {
    const base = mission(3);
    const [a, b] = base.merchants;
    const exit = (m: typeof a) => ({
      ...m,
      hex: m?.route.at(-1),
      routeIndex: m ? m.route.length - 1 : 0,
    });
    const one = { ...base, merchants: [exit(a), b] } as GameState;
    const first = merchantPhase(one, dice());
    expect(first.status).toBe('playing');
    const second = merchantPhase({ ...first, merchants: [exit(b)] } as GameState, dice());
    expect(second.status).toBe('won');
  });
});
