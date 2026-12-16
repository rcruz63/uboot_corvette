import { describe, expect, it } from 'vitest';
import { formatHexId } from '../../../src/engine/hex';
import { legalActions, resolveAutomatic } from '../../../src/games/corvette';
import { act, dice, hasRealData, hex, mission, player, uboat } from './realData';

// Casos C01-C27 de video-corvette-casos*.es.md (Misión 7): detección, AP y fase de la corbeta.
// Los casos no dan todas las posiciones: se montan las mínimas para reproducir cada tirada.
describe.skipIf(!hasRealData)('vídeo Corvette (Misión 7): detección y jugador', () => {
  it('C01+C02: el 4 sin DL2 se pierde; AP [1,3,3] = 3 + 1 Capitán = 4', () => {
    const state = mission(7);
    const out = resolveAutomatic(state, dice(4, 1, 1, 1, 1, 3, 3));
    expect(out.ap).toBe(4);
    expect(out.dl0).toBe(2);
    expect(out.uboats.map((u) => u.dl)).toEqual([1, 1]);
    expect(out.merchants.map((m) => formatHexId(m.hex))).toEqual(['E2', 'D2']);
  });

  it('C03: DETECTION de un DL1 sin ningún 5 no cambia nada y cuesta 2 AP', () => {
    const state = player(7, 5, { uboats: [uboat('U1', 'B6')] });
    const action = { type: 'DETECTION', level: 1, targetId: 'U1' } as const;
    const failed = act(state, action, [1, 2, 3, 6]);
    expect(failed.uboats[0]?.dl).toBe(1);
    expect(failed.ap).toBe(3);
    expect(act(state, action, [1, 1, 5, 1]).uboats[0]?.dl).toBe(2);
  });

  it('C08: dados 4, 6, 6: DL2 pasa a DL3 y salen dos DL1 a 3 hexes (dirección 4 y 6)', () => {
    const state = mission(7, 2, {
      corvette: { ...mission(7).corvette, hex: hex('E5') },
      uboats: [uboat('U1', 'E7', { dl: 2 })],
      dl0: 3,
    });
    const out = resolveAutomatic(state, dice(4, 6, 6, 1, 4, 6, 1, 1, 1));
    expect(out.uboats[0]?.dl).toBe(3);
    expect(out.dl0).toBe(1);
    expect(out.uboats.slice(1).map((u) => formatHexId(u.hex))).toEqual(['E8', 'B3']);
    expect(out.uboats.slice(1).map((u) => u.dl)).toEqual([1, 1]);
  });

  it('C13: el último DL0 sale con el 6 y dirección 1, a 3 hexes de la corbeta', () => {
    const state = mission(7, 2, {
      corvette: { ...mission(7).corvette, hex: hex('E5') },
      uboats: [uboat('U1', 'A5', { dl: 3 })],
      dl0: 1,
    });
    const out = resolveAutomatic(state, dice(6, 1, 1, 1, 1, 1, 1, 1));
    expect(out.dl0).toBe(0);
    expect(formatHexId(out.uboats[1]?.hex ?? hex('A1'))).toBe('E2');
  });

  it('C09: 2 cargas contra DL3 y DL1: dañado, luego destruido (aciertos de más se pierden)', () => {
    const u1 = uboat('U1', 'B4', { dl: 3 });
    const state = player(7, 7, { uboats: [u1, uboat('U2', 'B2')] });
    const charge = { type: 'DEPTH_CHARGE' } as const;
    const first = act(state, charge, [4, 1, 1, 1, 1, 1]);
    expect(first.uboats.map((u) => [u.id, u.damaged])).toEqual([
      ['U1', true],
      ['U2', false],
    ]);
    const second = act(first, charge, [4, 4, 1, 1, 1, 1]);
    expect(second.uboats.map((u) => u.id)).toEqual(['U2']);
    expect(second.ap).toBe(3);
  });

  it('C18: tres cargas contra dos DL2: los dos acaban destruidos', () => {
    const state = player(7, 6, {
      uboats: [uboat('U1', 'B4', { dl: 2 }), uboat('U2', 'B2', { dl: 2 })],
    });
    const charge = { type: 'DEPTH_CHARGE' } as const;
    const a = act(state, charge, [5, 1, 1, 1, 1, 1]);
    const b = act(a, charge, [5, 1, 1, 5, 1, 1]);
    expect(b.uboats.map((u) => [u.id, u.damaged])).toEqual([['U2', true]]);
    const c = act(b, charge, [1, 5, 1]);
    expect(c.uboats).toEqual([]);
    expect(c.ap).toBe(0);
  });

  it('C24: REPAIR cuesta 4 AP con Ingeniero y arregla un AA', () => {
    const base = player(7, 7);
    const hurt = {
      ...base,
      corvette: { ...base.corvette, aaDamaged: [true, false] as [boolean, boolean] },
    };
    const fixed = act(hurt, { type: 'REPAIR', target: 'aa1' });
    expect(fixed.ap).toBe(3);
    expect(fixed.corvette.aaDamaged).toEqual([false, false]);
  });

  it('C26: el AA con 2 cañones sanos tira 4 dados; un 6 derriba al Heinkel', () => {
    const base = player(7, 7, { planes: [{ id: 'H1', hex: hex('B5'), facing: 1 }] });
    const out = act(base, { type: 'FIRE_AA', targetId: 'H1' }, [1, 1, 1, 6]);
    expect(out.planes).toEqual([]);
    expect(out.rollCount).toBe(base.rollCount + 4);
    const noGunner = {
      ...base,
      corvette: { ...base.corvette, crew: { ...base.corvette.crew, aaGunner: false } },
    };
    expect(act(noGunner, { type: 'FIRE_AA', targetId: 'H1' }, [1, 1, 1]).rollCount).toBe(
      base.rollCount + 3,
    );
  });

  it('el humo: tras ponerlo solo se puede terminar la fase', () => {
    const smoked = act(player(7, 6), { type: 'DEPLOY_SMOKE', hex: 'B4' });
    expect(legalActions(smoked)).toEqual([{ type: 'END_PHASE' }]);
  });
});
