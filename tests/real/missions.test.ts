import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { directionBetween, isInBoard, parseHexId } from '../../src/engine/hex';
import { createGame, stateInvariants } from '../../src/games/uboat';
import { playRandom } from '../games/uboat/playRandom';
import { hasRealData, realData, realMissions } from './realData';

describe.skipIf(!hasRealData)(
  'misiones reales de Lone U-Boat (se saltan sin content-src)',
  () => {
    const missions = hasRealData ? realMissions() : [];

    it('están las 10 misiones y los objetivos del libro', () => {
      expect(missions.map((m) => m.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const count = (id: number, kind: string) =>
        missions.find((m) => m.id === id)?.ships.filter((s) => s.kind === kind).length;
      expect(count(4, 'merchant')).toBe(2);
      expect(count(6, 'destroyer')).toBe(2);
      expect(count(9, 'corvette')).toBe(1);
      expect(count(10, 'merchant')).toBe(2);
    });

    it('todas las posiciones están dentro del mapa y las rutas son hexes contiguos', () => {
      missions.forEach((m) => {
        const hexes = [m.uboat.hex, m.anchor, ...m.ships.map((s) => s.hex)].map(
          parseHexId,
        );
        expect(hexes.every((h) => isInBoard(h, m.board))).toBe(true);
        m.ships.forEach((s) => {
          const route = s.route.map(parseHexId);
          const gaps = route
            .slice(1)
            .filter((h, i) => !directionBetween(route[i] as never, h));
          expect(gaps).toEqual([]);
        });
      });
    });

    it('reglas especiales de misión (p. 28, 38, 40)', () => {
      const start = (id: number) => createGame(realData(id), 1);
      expect(start(3).sub.depth).toBe('medium');
      expect(start(8).sub.depth).toBe('medium');
      expect(start(9).detection).toBe(3);
      expect(start(9).sub.depth).toBe('surface');
      expect(realData(8).mission.loseAtDetection).toBe(2);
    });

    it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])(
      'propiedad: la misión %i nunca ofrece acciones ilegales ni deja un estado inválido',
      (id) => {
        const data = realData(id);
        const picks = fc.array(fc.nat({ max: 1000 }), { minLength: 20, maxLength: 150 });
        fc.assert(
          fc.property(fc.integer({ min: 1, max: 2 ** 30 }), picks, (seed, p) => {
            expect(stateInvariants(playRandom(data, seed, p))).toEqual([]);
          }),
          { numRuns: 100 },
        );
      },
    );
  },
);
