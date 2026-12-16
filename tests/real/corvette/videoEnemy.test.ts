import { describe, expect, it } from 'vitest';
import { formatHexId, parseHexId } from '../../../src/engine/hex';
import { heinkelPhase } from '../../../src/games/corvette/heinkel/heinkelPhase';
import { eventPhase } from '../../../src/games/corvette/phases/eventPhase';
import { merchantPhase } from '../../../src/games/corvette/phases/merchantPhase';
import { uboatPhase } from '../../../src/games/corvette/uboats/uboatPhase';
import { dice, hasRealData, hex, player, uboat } from './realData';
import type { GameState } from '../../../src/games/corvette';

// Casos C04-C27 de video-corvette-casos*.es.md (Misión 7): fases de enemigo, Heinkel y sucesos.
const where = (state: GameState, id: string) =>
  formatHexId(state.uboats.find((u) => u.id === id)?.hex ?? hex('A1'));
const oneMerchant = (state: GameState): Partial<GameState> => ({
  merchants: state.merchants.slice(0, 1),
});

describe.skipIf(!hasRealData)('vídeo Corvette (Misión 7): enemigo', () => {
  it('C04: DL1 sin barco en su línea: el 3 lo mueve (dirección 2); los 4 se descartan', () => {
    const state = player(7, 0, { uboats: [uboat('U1', 'G9')] });
    const out = uboatPhase(state, dice(3, 4, 4, 2));
    expect(where(out, 'U1')).toBe('H8');
  });

  it('C05: DL1 [2,3,5]: avanza dos veces, lanza 3 torpedos, 1 acierto, daño 9 = cañón; sube a DL2', () => {
    const state = player(7, 0, { uboats: [uboat('U1', 'B6')] });
    const out = uboatPhase(state, dice(2, 3, 5, 5, 4, 2, 2, 4, 5));
    expect(where(out, 'U1')).toBe('B4');
    expect(out.uboats[0]?.dl).toBe(2);
    expect(out.corvette.gunDamaged).toBe(true);
    expect(out.corvette.hull).toBe(0);
  });

  it('C06: dos DL0 con 4 y 4 no hacen nada', () => {
    const out = uboatPhase(player(7, 0, { dl0: 2 }), dice(4, 4));
    expect(out.dl0).toBe(2);
    expect(out.corvette.hull).toBe(0);
  });

  it('C07: suceso 9: el DL1 sin daño más lejano se retira y el track DL0 sube', () => {
    const state = player(7, 0, {
      dl0: 2,
      uboats: [uboat('U1', 'G9'), uboat('U2', 'B5', { dl: 2 })],
    });
    const out = eventPhase(state, dice(4, 5));
    expect(out.uboats.map((u) => u.id)).toEqual(['U2']);
    expect(out.dl0).toBe(3);
  });

  it('C10: tres 1 seguidos: dos movimientos al azar (4 y 2) y, ya en línea, avanza hacia el mercante', () => {
    const base = player(7, 0, { uboats: [uboat('U1', 'D5')] });
    const state = { ...base, ...oneMerchant(base) };
    const out = uboatPhase(state, dice(1, 1, 1, 4, 2));
    expect(where(out, 'U1')).toBe('E5');
  });

  it('C11: DL1 adyacente con [2,5,6]: dos salvas, daños 8, 11, 5 y 5; DL1 -> DL2 -> DL3', () => {
    const base = player(7, 0, { uboats: [uboat('U1', 'B2')], merchants: [] });
    const gunHurt = { ...base.corvette, gunDamaged: true };
    const state = { ...base, corvette: gunHurt };
    const rolls = [2, 5, 6, 5, 4, 4, 4, 4, 4, 5, 6, 2, 3, 3, 4, 1, 2, 3];
    const out = uboatPhase(state, dice(...rolls));
    expect(out.uboats[0]?.dl).toBe(3);
    expect(out.corvette).toMatchObject({
      hull: 2,
      gunDamaged: true,
      aaDamaged: [true, true],
    });
  });

  it('C19: DL3 sumergido [1,3,6] con un mercante a rango 2 y otro a rango 0: dos impactos, 1 PC', () => {
    const base = player(7, 0, { uboats: [uboat('U1', 'E3', { dl: 3 })] });
    const [m1, m2] = base.merchants;
    const merchants = [
      { ...m1, hex: hex('E3'), facing: 4 as const, hp: 3 },
      { ...m2, hex: hex('E5'), facing: 3 as const, hp: 3 },
    ];
    const out = uboatPhase(
      { ...base, merchants } as GameState,
      dice(1, 3, 6, 3, 4, 5, 3, 3, 3, 4),
    );
    expect(out.merchants.map((m) => m.hp)).toEqual([3, 1]);
  });

  it('C20 y C16: el suceso 10 baja un DL3 sin daño; el 7 repite la fase de mercantes', () => {
    const down = eventPhase(
      player(7, 0, { uboats: [uboat('U1', 'B6', { dl: 3 })] }),
      dice(5, 5),
    );
    expect(down.uboats[0]?.dl).toBe(2);
    const state = player(7, 0);
    const again = eventPhase(state, dice(3, 4));
    expect(again.merchants.map((m) => m.routeIndex)).toEqual([1, 1]);
  });

  it('C21: un mercante con 1 PC avanza con un 3 y se queda con un 2', () => {
    const base = player(7, 0);
    const hurt = { ...base, merchants: base.merchants.map((m) => ({ ...m, hp: 1 })) };
    expect(merchantPhase(hurt, dice(2, 2)).merchants.map((m) => m.routeIndex)).toEqual([
      0, 0,
    ]);
    expect(merchantPhase(hurt, dice(3, 3)).merchants.map((m) => m.routeIndex)).toEqual([
      1, 1,
    ]);
  });

  it('C25: Heinkel con d6 3 avanza 2 hexes (d3) y gira hacia la corbeta', () => {
    const state = player(7, 0, {
      planes: [{ id: 'H1', hex: parseHexId('E9'), facing: 1 }],
    });
    const out = heinkelPhase(state, dice(3));
    expect(formatHexId(out.planes[0]?.hex ?? hex('A1'))).toBe('E7');
    expect(out.planes[0]?.facing).not.toBe(1);
  });

  it('C27: el último mercante con 1 PC sale con un 5 (3+) y gana en el acto', () => {
    const base = player(7, 0);
    const last = { ...base.merchants[0], hex: hex('G10'), routeIndex: 10, hp: 1 };
    const out = merchantPhase(
      { ...base, merchants: [last], escaped: 1 } as GameState,
      dice(5),
    );
    expect(out.status).toBe('won');
  });

  it('suceso 2 de la Misión 7 coloca un Heinkel en el borde, mirando a la corbeta', () => {
    const out = eventPhase(player(7, 0), dice(1, 1, 1, 1, 1, 1));
    expect(out.planes).toHaveLength(1);
  });
});
