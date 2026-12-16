import { describe, expect, it } from 'vitest';
import { createManualDice } from '../../../src/engine';
import { formatHexId, parseHexId } from '../../../src/engine/hex';
import { resolveAutomatic } from '../../../src/games/corvette';
import { heinkelPhase } from '../../../src/games/corvette/heinkel/heinkelPhase';
import { eventPhase } from '../../../src/games/corvette/phases/eventPhase';
import { merchantPhase } from '../../../src/games/corvette/phases/merchantPhase';
import { uboatPhase } from '../../../src/games/corvette/uboats/uboatPhase';
import { syntheticData } from '../../fixtures/corvette/syntheticData';
import { playerTurn, startedGame, withMerchant, withUboat } from './helpers';

const data = syntheticData();
const base = () => playerTurn(startedGame(data, [1, 1, 1, 1, 2, 5, 3]), 0);
const dice = (...v: number[]) => createManualDice(v);

describe('fase 2: mercantes (p. 11)', () => {
  it('un mercante que termina su línea sale del mapa y gana la escolta', () => {
    const last = withMerchant(base(), { hex: parseHexId('D4'), routeIndex: 2 });
    const out = merchantPhase(last, dice());
    expect(out.status).toBe('won');
    expect(out.escaped).toBe(1);
  });

  it('con 1 PC avanza solo si el dado alcanza la tabla (sintética: 4+)', () => {
    const hurt = withMerchant(base(), { hp: 1 });
    expect(merchantPhase(hurt, dice(3)).merchants[0]?.routeIndex).toBe(1);
    expect(merchantPhase(hurt, dice(4)).merchants[0]?.routeIndex).toBe(2);
  });

  it('un mercante que entra en el hex de la corbeta provoca la derrota', () => {
    const state = withMerchant(base(), { hex: parseHexId('D3'), routeIndex: 1 });
    const crash = { ...state, corvette: { ...state.corvette, hex: parseHexId('D4') } };
    expect(merchantPhase(crash, dice()).status).toBe('lost');
  });
});

describe('fase 4: U-Boats (p. 17-20)', () => {
  it('DL1 dañado: el 1 lo acerca, el 5 lanza 1 torpedo que impacta y sube a DL2', () => {
    const state = withUboat(base(), 'D8', { id: 'U1', dl: 1, damaged: true });
    const out = uboatPhase(state, dice(1, 5, 1, 4, 3, 3));
    const u = out.uboats[0];
    expect(u && formatHexId(u.hex)).toBe('D7');
    expect(u?.dl).toBe(2);
    expect(out.corvette.engineDamaged).toBe(true);
    expect(out.rollCount).toBe(state.rollCount + 6);
  });

  it('un DL3 sumergido con el 3 y sin barco en su línea se mueve al azar', () => {
    const state = withUboat(base(), 'A1', { id: 'U1', dl: 3 });
    const out = uboatPhase(state, dice(3, 6, 6, 3));
    expect(out.uboats[0]?.dl).toBe(3);
  });

  it('DL3 en superficie con el 1 y sin objetivo se repara y se sumerge', () => {
    const far = withUboat(base(), 'H10', {
      id: 'U1',
      dl: 3,
      damaged: true,
      surfaced: true,
    });
    const out = uboatPhase(far, dice(1, 2, 6));
    expect(out.uboats[0]).toMatchObject({ damaged: false, surfaced: false });
  });

  it('DL0: un 5 golpea a la corbeta, el 6 de impactos da 2 y aparece un DL1 a 5 hexes', () => {
    const state = { ...base(), dl0: 1 };
    const out = uboatPhase(state, dice(5, 6, 6, 6, 4, 4, 4));
    expect(out.corvette.gunDamaged).toBe(true);
    expect(out.dl0).toBe(0);
    const spawned = out.uboats[0];
    expect(spawned && formatHexId(spawned.hex)).toBe('D10');
  });

  it('DL0 con 1-3 no hace nada', () => {
    const out = uboatPhase({ ...base(), dl0: 2 }, dice(2, 3));
    expect(out.dl0).toBe(2);
  });
});

describe('fase 5: Heinkel (p. 23)', () => {
  const plane = (hex: string, facing: 1 | 2 | 3 | 4 | 5 | 6) => ({
    ...base(),
    planes: [{ id: 'H1', hex: parseHexId(hex), facing }],
  });

  it('avanza d3, gira hacia la corbeta y golpea a los barcos a rango 0-1', () => {
    const out = heinkelPhase(plane('D9', 1), dice(6, 6, 6));
    expect(formatHexId(out.planes[0]?.hex ?? { q: 0, r: 0 })).toBe('D6');
    expect(out.corvette.gunDamaged).toBe(true);
  });

  it('si sale del mapa al avanzar se retira', () => {
    expect(heinkelPhase(plane('D1', 1), dice(3)).planes).toEqual([]);
  });

  it('con humo en su hex no ataca', () => {
    const smoky = { ...plane('D9', 1), smoke: parseHexId('D6') };
    expect(heinkelPhase(smoky, dice(6)).corvette.gunDamaged).toBe(false);
  });
});

describe('fase 6: sucesos (p. 24-25)', () => {
  it('refuerzo: el track DL0 sube si hay menos U-Boats que el máximo', () => {
    const out = eventPhase(base(), dice(5, 5));
    expect(out.dl0).toBe(1);
  });

  it('un DL2 sin daño más lejano baja a DL1', () => {
    const state = withUboat(base(), 'D8', { id: 'U1', dl: 2 });
    const out = eventPhase(state, dice(3, 2));
    expect(out.uboats[0]?.dl).toBe(1);
  });

  it('un DL1 se retira y el track sube', () => {
    const state = withUboat(base(), 'D8', { id: 'U1', dl: 1 });
    const out = eventPhase(state, dice(4, 2));
    expect(out.uboats).toEqual([]);
    expect(out.dl0).toBe(1);
  });

  it('mar favorable repite la fase de mercantes; se declina si chocarían', () => {
    const out = eventPhase(base(), dice(2, 2));
    expect(out.merchants[0]?.routeIndex).toBe(2);
    const near = withMerchant(base(), { hex: parseHexId('D2'), routeIndex: 0 });
    const close = { ...near, corvette: { ...near.corvette, hex: parseHexId('D3') } };
    const declined = eventPhase(close, dice(2, 2));
    expect(declined.status).toBe('playing');
  });

  it('el humo se retira al empezar la fase 6', () => {
    const out = eventPhase({ ...base(), smoke: parseHexId('D6') }, dice(4, 4));
    expect(out.smoke).toBeNull();
  });
});

describe('detección (p. 9-10)', () => {
  it('con un solo candidato lo sube; con varios espera la elección del jugador', () => {
    const one = startedGame(data, [3, 1, 1, 1, 2, 2, 2]);
    expect(one.uboats[0]?.dl).toBe(3);
    const base2 = withUboat(startedGame(data, [1, 1, 1, 1, 1, 1, 1]), 'D7', {
      id: 'U2',
      dl: 2,
    });
    const asked = resolveAutomatic(
      { ...base2, phase: 'detection' as const, ap: null, detectionQueue: [3] },
      dice(),
    );
    expect(asked.pending?.candidates).toEqual(['U1', 'U2']);
  });
});
