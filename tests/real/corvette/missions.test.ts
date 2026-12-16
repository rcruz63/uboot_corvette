import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { directionBetween, parseHexId } from '../../../src/engine/hex';
import { createGame, legalActions, stateInvariants } from '../../../src/games/corvette';
import { isOnBoard } from '../../../src/games/corvette/core/isOnBoard';
import { playRandom } from '../../games/corvette/playRandom';
import { hasRealData, mission, realData, realMissions } from './realData';

describe.skipIf(!hasRealData)(
  'misiones reales de Lone Corvette (se saltan sin content-src)',
  () => {
    const missions = hasRealData ? realMissions() : [];

    it('están las 10 misiones con sus U-Boats iniciales (corvette-misiones.es.md)', () => {
      expect(missions.map((m) => m.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const total = missions.map((m) => m.uboats.length + m.dl0);
      expect(total).toEqual([3, 3, 3, 4, 4, 4, 4, 4, 4, 5]);
      expect(missions.map((m) => m.merchants.length)).toEqual([
        1, 1, 2, 0, 1, 0, 2, 1, 0, 1,
      ]);
      expect(missions.map((m) => m.heinkel.length)).toEqual([
        0, 0, 0, 0, 0, 0, 0, 0, 2, 0,
      ]);
    });

    it('todo está dentro del mapa y las rutas son hexes contiguos', () => {
      missions.forEach((m) => {
        const state = createGame(realData(m.id), 1);
        const hexes = [
          state.corvette.hex,
          ...state.merchants.map((x) => x.hex),
          ...state.uboats.map((u) => u.hex),
        ];
        expect(hexes.every((h) => isOnBoard(state, h))).toBe(true);
        m.merchants.forEach((s) => {
          const route = s.route.map(parseHexId);
          const gaps = route
            .slice(1)
            .filter((h, i) => !directionBetween(route[i] as never, h));
          expect(gaps).toEqual([]);
        });
      });
    });

    it('las tablas de sucesos cubren 2-12 y la corbeta puede jugar el primer turno', () => {
      missions.forEach((m) => {
        const covered = Array.from({ length: 11 }, (_, i) => i + 2).every((v) =>
          m.events.some((row) => v >= row.from && v <= row.to),
        );
        expect(covered).toBe(true);
        const ready = mission(m.id, 1);
        expect(legalActions(ready)).toEqual([]);
      });
    });

    it('propiedades: partidas aleatorias en las 10 misiones mantienen el estado válido', () => {
      const ids = fc.constantFrom(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
      const picks = fc.array(fc.nat({ max: 1000 }), { minLength: 20, maxLength: 120 });
      fc.assert(
        fc.property(
          ids,
          fc.integer({ min: 1, max: 2 ** 30 }),
          picks,
          (id, seed, list) => {
            const end = playRandom(realData(id), seed, list);
            expect(stateInvariants(end)).toEqual([]);
          },
        ),
        { numRuns: 100 },
      );
    });
  },
);
