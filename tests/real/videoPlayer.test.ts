import { describe, expect, it } from 'vitest';
import { resolveAutomatic } from '../../src/games/uboat';
import { hasRealData } from './realData';
import { act, dice, mission2, placed, ship } from './videoHelpers';

// Casos U01-U24 de video-uboat-casos.es.md: fase del jugador (AP, gasto, torpedos, salida).
describe.skipIf(!hasRealData)('vídeo U-Boat (Misión 2): jugador', () => {
  it('U01: 3d6 mayor 6 + Capitán = 7 AP; MOVE a Medio 3 y TURN 2 dejan 2', () => {
    const waiting = resolveAutomatic(mission2('medium'), dice(6, 4, 2));
    expect(waiting.ap).toBe(7);
    const moved = act(act(waiting, { type: 'MOVE' }), { type: 'TURN', side: 'left' });
    expect(moved.ap).toBe(2);
  });

  it('U05: [3,3,4] = 5 AP; un MOVE a Medio deja 2', () => {
    const waiting = resolveAutomatic(mission2('medium'), dice(3, 3, 4));
    expect(act(waiting, { type: 'MOVE' }).ap).toBe(2);
  });

  it('U08: subir a Periscopio 1 + MOVE 2 + MOVE 2 + TURN 1 + TURN 1 = 7 AP exactos', () => {
    let s = resolveAutomatic(mission2('medium'), dice(6, 1, 1));
    const plan = [
      { type: 'CHANGE_DEPTH', way: 'up' },
      { type: 'MOVE' },
      { type: 'MOVE' },
      { type: 'TURN', side: 'left' },
      { type: 'TURN', side: 'left' },
    ] as const;
    for (const step of plan) s = act(s, step);
    expect(s.ap).toBe(0);
    expect(s.sub.depth).toBe('periscope');
  });

  it('U13: 2 torpedos de los tubos 2 y 3, rango 2 de lado, 3+: dos impactos = DL +1 una vez', () => {
    const corvette = ship('C1', 'corvette', 'I5', 2);
    const state = placed(mission2('periscope', 5), [corvette], 'I7');
    const fire = { type: 'FIRE_TORPS', end: 'bow', tubes: [2, 3] } as const;
    const after = act(state, fire, [3, 2, 4, 3]);
    expect(after.sub.tubes).toEqual(['loaded', 'empty', 'empty', 'loaded', 'loaded']);
    expect(after.detection).toBe(1);
    expect(after.ships[0]?.damaged).toBe(true);
    expect(after.ap).toBe(3);
  });

  it('U14: un torpedo (dado 4) a una corbeta ya dañada: DL 1 -> 2; daño 1 no cambia nada', () => {
    const corvette = ship('C1', 'corvette', 'I5', 2, true);
    const state = placed(mission2('periscope', 2), [corvette], 'I7', { detection: 1 });
    const after = act(state, { type: 'FIRE_TORPS', end: 'bow', tubes: [1] }, [4, 1]);
    expect(after.detection).toBe(2);
    expect(after.ships[0]?.damaged).toBe(true);
  });

  it('U18: cargar 2 tubos en Periscopio (4 AP) y disparar 3 torpedos con DL 3 hunde el mercante', () => {
    const merchant = ship('M1', 'merchant', 'I3', 2);
    let s = placed(mission2('periscope', 7), [merchant], 'I7', { detection: 3 });
    s = {
      ...s,
      sub: { ...s.sub, tubes: ['empty', 'empty', 'loaded', 'loaded', 'loaded'] },
    };
    s = act(s, { type: 'LOAD_TORPS', tubes: [1, 2] });
    expect(s.ap).toBe(3);
    const after = act(s, { type: 'FIRE_TORPS', end: 'bow', tubes: [1, 2, 3] }, [2, 5, 4]);
    expect(after.ships).toEqual([]);
    expect(after.detection).toBe(3);
    expect(after.ap).toBe(1);
  });

  it('U24: sale por la flecha roja con el mercante hundido = victoria; antes no se puede', () => {
    const base = placed(
      mission2('surface', 3),
      [ship('M1', 'merchant', 'F8', 4)],
      'F10',
      {},
    );
    const facingOut = { ...base, sub: { ...base.sub, facing: 4 as const } };
    expect(() => act(facingOut, { type: 'MOVE' })).toThrow();
    const cleared = { ...facingOut, ships: [] };
    const won = act(cleared, { type: 'MOVE' });
    expect(won.status).toBe('won');
  });
});
