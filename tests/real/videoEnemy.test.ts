import { describe, expect, it } from 'vitest';
import { activateEscort } from '../../src/games/uboat/enemy/activateEscort';
import { detectionPhase } from '../../src/games/uboat/phases/detectionPhase';
import { eventPhase } from '../../src/games/uboat/phases/eventPhase';
import { hasRealData } from './realData';
import { dice, hex, mission2, placed, ship, where } from './videoHelpers';

// Casos U02-U22 de video-uboat-casos.es.md: escoltas, detección y sucesos. Las posiciones se
// construyen para que cada dado produzca lo que cuenta el vídeo (anclas de la Misión 2: F7).
describe.skipIf(!hasRealData)('vídeo U-Boat (Misión 2): enemigo', () => {
  const corvette = (at: string, facing: 1 | 2 | 3 | 4 | 5 | 6, damaged = false) =>
    placed(mission2('medium'), [ship('C1', 'corvette', at, facing, damaged)], 'I7');

  it('U02: DL 0, dados [5,6]: el 5 no hace nada; el 6 mueve 1 y gira hacia el Ancla', () => {
    const after = activateEscort(corvette('C5', 4), dice(5, 6), 'C1');
    expect(where(after, 'C1')).toBe('C6/3');
  });

  it('U03: DL 0, dados [5,5]: nada', () => {
    const after = activateEscort(corvette('C5', 4), dice(5, 5), 'C1');
    expect(where(after, 'C1')).toBe('C5/4');
  });

  it('U06: dados [3,3] mirando directo al Ancla sin bloqueo: mueve 2 y no gira', () => {
    const after = activateEscort(corvette('F3', 4), dice(3, 3), 'C1');
    expect(where(after, 'C1')).toBe('F5/4');
  });

  it('U09: dados [3,4]: el 3 mueve y gira al Ancla; el 4 mueve y no gira', () => {
    const after = activateEscort(corvette('C5', 4), dice(3, 4), 'C1');
    expect(where(after, 'C1')).toBe('D6/3');
  });

  it('U16: corbeta dañada, DL 3: solo 2 dados [3,4] aunque el DL sea 3; fuera de rango de cargas', () => {
    const base = placed(
      mission2('periscope'),
      [ship('C1', 'corvette', 'C5', 4, true)],
      'E5',
    );
    const after = activateEscort({ ...base, detection: 3 }, dice(3, 4), 'C1');
    expect(where(after, 'C1')).toBe('D6/3');
    expect(after.sub.hull).toBe(0);
  });

  it('U22: DL 3, [1,3,3,4,5]: avanza hasta quedar adyacente y las cargas dan 1d6 = 2 (+1 casco)', () => {
    const base = placed(mission2('periscope'), [ship('C1', 'corvette', 'E9', 1)], 'E5');
    const after = activateEscort({ ...base, detection: 3 }, dice(1, 3, 3, 4, 5, 2), 'C1');
    expect(where(after, 'C1')).toBe('E6/1');
    expect(after.sub.hull).toBe(1);
    expect(after.sub.depth).toBe('periscope');
  });

  it('U15: Periscopio 2+ con Sonar vivo = 3+; escolta a rango 3, dado 6: DL 2 -> 3', () => {
    const base = placed(mission2('periscope'), [ship('C1', 'corvette', 'I4', 4)], 'I7');
    const after = detectionPhase({ ...base, detection: 2 }, dice(6));
    expect(after.detection).toBe(3);
  });

  it('U12: suceso 7 (radio) con Periscopio y DL 0: DL pasa a 1', () => {
    expect(eventPhase(mission2('periscope'), dice(3, 4)).detection).toBe(1);
  });

  it('U04 y U07: suceso 8 (silencio) con DL 0 y suceso 10 (presión) a Medio no cambian nada', () => {
    expect(eventPhase(mission2('medium'), dice(4, 4)).detection).toBe(0);
    expect(eventPhase(mission2('medium'), dice(5, 5)).sub.hull).toBe(0);
  });

  it('U10 y U21: B24 con DL 0, o con 2 ya en el mapa, no se coloca', () => {
    expect(eventPhase(mission2('medium'), dice(2, 3)).planes).toEqual([]);
    const two = [
      { id: 'B1', hex: hex('A1'), facing: 1 as const },
      { id: 'B2', hex: hex('A2'), facing: 1 as const },
    ];
    const crowded = { ...mission2('medium'), detection: 3 as const, planes: two };
    expect(eventPhase(crowded, dice(2, 3)).planes).toHaveLength(2);
  });

  it('U17: suceso 4 con DL 3: el B24 entra por el borde de la línea más larga mirando al U-Boat', () => {
    const base = placed(mission2('medium'), [], 'A1');
    const after = eventPhase({ ...base, detection: 3 }, dice(1, 3));
    expect(after.planes.map((p) => [p.id, p.facing])).toEqual([['B1', 1]]);
  });
});
