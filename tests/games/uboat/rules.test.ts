import { describe, expect, it } from 'vitest';
import { createManualDice, DiceRequestError } from '../../../src/engine';
import { formatHexId } from '../../../src/engine/hex';
import { addHullDamage } from '../../../src/games/uboat/core/addHullDamage';
import { applyAction, legalActions, resolveAutomatic } from '../../../src/games/uboat';
import { syntheticData } from '../../fixtures/uboat/syntheticData';
import { act, startedGame } from './helpers';

const data = syntheticData();
const none = createManualDice([]);

describe('inicio de turno (p. 9)', () => {
  it('AP = el dado más alto + 1 con Capitán', () => {
    const state = startedGame(data, [2, 5, 3]);
    expect(state.ap).toBe(6);
    expect(state.events.at(-1)?.roll?.values).toEqual([2, 5, 3]);
    expect(state.events.at(-1)?.rule.id).toBe('uboat.phase1.action-points');
  });

  it('con el motor dañado se tiran solo 2d6', () => {
    const base = startedGame(data, [1, 1, 1]);
    const hurt = { ...base, ap: null, sub: { ...base.sub, engineDamaged: true } };
    const state = resolveAutomatic(hurt, createManualDice([4, 2]));
    expect(state.ap).toBe(5);
  });
});

describe('acciones del jugador', () => {
  it('rechaza una acción ilegal con un error tipado', () => {
    const state = startedGame(data, [6, 6, 6]);
    const result = applyAction(state, { type: 'FIRE_DECK_GUN', targetId: 'C1' }, none);
    expect(result).toMatchObject({ ok: false, error: { code: 'illegal_action' } });
  });

  it('MOVE cuesta 1 AP en Superficie y mueve un hex hacia delante', () => {
    const state = startedGame(data, [3, 3, 3]);
    const moved = act(state, { type: 'MOVE' }, none);
    expect(moved.ap).toBe(3);
    expect(formatHexId(moved.sub.hex)).toBe('E4');
  });

  it('con pocos AP no se ofrecen acciones que no se pueden pagar', () => {
    const state = { ...startedGame(data, [1, 1, 1]), ap: 1 };
    const types = legalActions(state).map((a) => a.type);
    expect(types).toContain('MOVE');
    expect(types).not.toContain('FIRE_TORPS');
  });

  it('cambiar de profundidad: una vez por turno', () => {
    const state = startedGame(data, [6, 6, 6]);
    const down = act(state, { type: 'CHANGE_DEPTH', way: 'down' }, none);
    expect(down.sub.depth).toBe('periscope');
    expect(legalActions(down).some((a) => a.type === 'CHANGE_DEPTH')).toBe(false);
  });
});

describe('torpedos (p. 12)', () => {
  it('impacto de lado a rango 2: 1d6 en la tabla del barco; hunde el mercante', () => {
    const state = startedGame(data, [6, 6, 6]);
    const fire = { type: 'FIRE_TORPS', end: 'bow', tubes: [1] } as const;
    const after = act(state, fire, createManualDice([4, 5]));
    expect(after.ships.map((s) => s.id)).toEqual(['C1', 'D1']);
    expect(after.sub.tubes[0]).toBe('empty');
    expect(after.detection).toBe(1);
  });

  it('el torpedo que falla sigue y la partida pide el dado que falta', () => {
    const state = startedGame(data, [6, 6, 6]);
    const fire = { type: 'FIRE_TORPS', end: 'bow', tubes: [1] } as const;
    expect(() => act(state, fire, createManualDice([1]))).not.toThrow();
    expect(() => act(state, fire, createManualDice([]))).toThrow(DiceRequestError);
    expect(state.sub.tubes[0]).toBe('loaded');
  });

  it('3 torpedos fallados suben DL +1 (dudas nº 7)', () => {
    const state = startedGame(data, [6, 6, 6]);
    const fire = { type: 'FIRE_TORPS', end: 'bow', tubes: [1, 2, 3] } as const;
    const after = act(state, fire, createManualDice([1, 1, 1]));
    expect(after.detection).toBe(1);
  });
});

describe('fin de turno y enemigos', () => {
  it('empate de escoltas: pide elegir (dudas nº 4) y luego el turno 2 empieza', () => {
    const state = startedGame(data, [3, 3, 3]);
    const waiting = resolveAutomatic(act(state, { type: 'END_PHASE' }, none), none);
    const choices = legalActions(waiting).map((a) => a.type);
    expect(choices).toEqual(['CHOOSE_ESCORT', 'CHOOSE_ESCORT']);
    const picked = act(
      waiting,
      { type: 'CHOOSE_ESCORT', shipId: 'C1' },
      createManualDice([2, 2]),
    );
    const next = resolveAutomatic(picked, createManualDice([2, 2, 2, 6, 6, 1, 1, 1]));
    expect(next.turn).toBe(2);
    expect(next.phase).toBe('uboat');
    expect(next.ap).toBe(2);
  });

  it('un mercante que sale del mapa sin hundirse pierde la partida (p. 14)', () => {
    const state = startedGame(data, [3, 3, 3]);
    const mission = { ...state.data.mission, sinkKinds: ['merchant' as const] };
    const late = {
      ...state,
      data: { ...state.data, mission },
      ships: state.ships.map((s) => (s.id === 'M1' ? { ...s, routeIndex: 2 } : s)),
    };
    const ended = act(late, { type: 'END_PHASE' }, none);
    const next = resolveAutomatic(ended, createManualDice([1, 1, 1, 6, 6]));
    expect(next.status).toBe('lost');
    expect(next.endReason).toMatch(/escaped/);
  });

  it('casco 4 destruye el U-Boat', () => {
    const state = startedGame(data, [3, 3, 3]);
    const doomed = addHullDamage({ ...state, sub: { ...state.sub, hull: 3 } }, 1);
    expect(doomed.status).toBe('lost');
    expect(doomed.phase).toBe('ended');
  });
});
