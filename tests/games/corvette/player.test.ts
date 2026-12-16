import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { createManualDice, DiceRequestError } from '../../../src/engine';
import { ALL_DIRECTIONS, formatHexId, hexDistance } from '../../../src/engine/hex';
import { applyAction, legalActions, resolveAutomatic } from '../../../src/games/corvette';
import { canSee } from '../../../src/games/corvette/core/canSee';
import { gunArc } from '../../../src/games/corvette/core/gunArc';
import { syntheticData } from '../../fixtures/corvette/syntheticData';
import { act, playerTurn, startedGame, withUboat } from './helpers';

const data = syntheticData();
const none = createManualDice([]);
const ready = () => startedGame(data, [1, 1, 1, 1, 2, 5, 3]);

describe('inicio de turno (p. 9-12)', () => {
  it('AP = el dado más alto + 1 con Capitán; queda en el registro', () => {
    const state = ready();
    expect(state.ap).toBe(6);
    expect(state.events.at(-1)?.roll?.values).toEqual([2, 5, 3]);
    expect(state.events.at(-1)?.rule.id).toBe('corvette.phase3.action-points');
  });

  it('con el motor dañado se tiran solo 2d6; sin Capitán no hay +1', () => {
    const hurt = {
      ...ready(),
      ap: null,
      corvette: { ...ready().corvette, engineDamaged: true },
    };
    const noCaptain = {
      ...hurt,
      corvette: { ...hurt.corvette, crew: { ...hurt.corvette.crew, captain: false } },
    };
    expect(resolveAutomatic(noCaptain, createManualDice([4, 2])).ap).toBe(4);
  });

  it('si faltan dados manuales lanza DiceRequestError y no cambia nada', () => {
    const base = { ...ready(), ap: null };
    expect(() => resolveAutomatic(base, createManualDice([3, 3]))).toThrow(
      DiceRequestError,
    );
  });
});

describe('acciones del jugador', () => {
  it('rechaza una acción ilegal con un error tipado', () => {
    const result = applyAction(ready(), { type: 'FIRE_GUN', targetId: 'U1' }, none);
    expect(result).toMatchObject({ ok: false, error: { code: 'illegal_action' } });
  });

  it('MOVE cuesta 1 AP, mueve un hex y puede girar después', () => {
    const moved = act(ready(), { type: 'MOVE', turn: 'right' }, none);
    expect(moved.ap).toBe(5);
    expect(formatHexId(moved.corvette.hex)).toBe('D4');
    expect(moved.corvette.facing).toBe(2);
  });

  it('no se puede mover a tierra ni a un hex con un barco', () => {
    const state = ready();
    const toLand = {
      ...state,
      corvette: { ...state.corvette, hex: { q: 2, r: 2 }, facing: 5 as const },
    };
    expect(legalActions(toLand).some((a) => a.type === 'MOVE')).toBe(false);
  });

  it('embestir un U-Boat en superficie lo destruye y la corbeta recibe 1 impacto (p. 12)', () => {
    const state = withUboat(ready(), 'D4', { dl: 3, damaged: true, surfaced: true });
    const rammed = act(state, { type: 'MOVE', turn: 'none' }, createManualDice([6, 6]));
    expect(rammed.uboats.some((u) => u.surfaced)).toBe(false);
    expect(rammed.corvette.gunDamaged).toBe(true);
  });

  it('DEPTH CHARGE: el primer impacto daña, el segundo destruye (p. 13)', () => {
    const state = withUboat(playerTurn(ready(), 6), 'D6', { id: 'U1', dl: 2 });
    const first = act(state, { type: 'DEPTH_CHARGE' }, createManualDice([4, 1, 1]));
    expect(first.uboats[0]?.damaged).toBe(true);
    expect(first.ap).toBe(4);
    const second = act(first, { type: 'DEPTH_CHARGE' }, createManualDice([1, 1, 5]));
    expect(second.uboats).toEqual([]);
  });

  it('el cañón de 4" solo ve el arco frontal y cualquier dado de 3+ destruye (datos sintéticos)', () => {
    const base = playerTurn(
      { ...ready(), corvette: { ...ready().corvette, facing: 4 } },
      4,
    );
    const ahead = withUboat(base, 'D7', {
      id: 'U1',
      dl: 3,
      damaged: true,
      surfaced: true,
    });
    expect(legalActions(ahead)).toContainEqual({ type: 'FIRE_GUN', targetId: 'U1' });
    const side = withUboat(base, 'F5', {
      id: 'U1',
      dl: 3,
      damaged: true,
      surfaced: true,
    });
    expect(legalActions(side).some((a) => a.type === 'FIRE_GUN')).toBe(false);
    expect(
      act(ahead, { type: 'FIRE_GUN', targetId: 'U1' }, createManualDice([1, 3])).uboats,
    ).toEqual([]);
  });

  it('el humo es la última acción y bloquea la línea de visión (p. 14-15)', () => {
    const smoked = act(playerTurn(ready(), 5), { type: 'DEPLOY_SMOKE', hex: 'D6' }, none);
    expect(legalActions(smoked)).toEqual([{ type: 'END_PHASE' }]);
    expect(canSee(smoked, smoked.corvette.hex, { q: 3, r: 8 - 1 })).toBe(false);
  });

  it('REPAIR cuesta más sin Ingeniero y arregla un AA', () => {
    const hurt = playerTurn(ready(), 4);
    const state = {
      ...hurt,
      corvette: { ...hurt.corvette, aaDamaged: [true, false] as [boolean, boolean] },
    };
    const fixed = act(state, { type: 'REPAIR', target: 'aa1' }, none);
    expect(fixed.ap).toBe(1);
    expect(fixed.corvette.aaDamaged).toEqual([false, false]);
    const noEng = {
      ...state,
      corvette: { ...state.corvette, crew: { ...state.corvette.crew, engineer: false } },
    };
    expect(legalActions(noEng).some((a) => a.type === 'REPAIR')).toBe(false);
  });
});

describe('arco del cañón de 4" (dudas nº 19)', () => {
  it('son 15 hexes: 3, 5 y 7 a Rango 1, 2 y 3, en cualquier orientación', () => {
    fc.assert(
      fc.property(fc.constantFrom(...ALL_DIRECTIONS), (facing) => {
        const corvette = { ...ready().corvette, facing };
        const arc = gunArc(corvette);
        const at = (r: number) =>
          arc.filter((h) => hexDistance(corvette.hex, h) === r).length;
        expect([arc.length, at(1), at(2), at(3)]).toEqual([15, 3, 5, 7]);
      }),
      { numRuns: 100 },
    );
  });
});
