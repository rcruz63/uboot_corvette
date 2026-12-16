import { describe, expect, it } from 'vitest';
import type { Dice } from '../../src/engine';
import { DiceRequestError } from '../../src/engine';
import type { GameSession } from '../../src/ui/game/GameSession.types';
import { createDiceSetup } from '../../src/ui/play/createDiceSetup';
import { performAction } from '../../src/ui/play/performAction';
import { setDiceMode } from '../../src/ui/play/setDiceMode';
import { startPlay } from '../../src/ui/play/startPlay';
import { submitDie } from '../../src/ui/play/submitDie';

// Sesión falsa: "tirar" suma un dado d6 al contador; sirve para probar la cola de dados manuales.
function fake(total: number, auto: boolean): GameSession {
  return {
    game: 'uboat',
    missionId: 1,
    options: () => [{ key: 'roll', label: 'Tirar', group: 'x' }],
    perform: (key, dice: Dice) =>
      key === 'roll'
        ? { ok: true, session: fake(total + dice.roll(6, 'prueba'), auto) }
        : { ok: false, message: 'no' },
    advance: () => fake(total, auto),
    view: () => ({ turn: total }) as never,
    serialize: () => String(total),
  };
}

const total = (s: GameSession): number => s.view().turn;

describe('estado de la partida con dados', () => {
  it('automático: la acción se resuelve sin pedir nada', () => {
    const state = performAction(startPlay(fake(0, true), createDiceSetup(7)), 'roll');
    expect(state.request).toBeNull();
    expect(total(state.session)).toBeGreaterThan(0);
  });

  it('manual: pide el dado, no cambia nada y lo gasta al recibirlo', () => {
    const manual = setDiceMode(startPlay(fake(0, false), createDiceSetup(1)), 'manual');
    const asked = performAction(manual, 'roll');
    expect(asked.request).toEqual({ sides: 6, purpose: 'prueba' });
    expect(total(asked.session)).toBe(0);
    const done = submitDie(asked, 4);
    expect(total(done.session)).toBe(4);
    expect(done.request).toBeNull();
    expect(done.dice.queue.values).toEqual([]);
  });

  it('rechaza un dado fuera de rango y sigue pidiéndolo', () => {
    const asked = performAction(
      setDiceMode(startPlay(fake(0, false), createDiceSetup(1)), 'manual'),
      'roll',
    );
    const bad = submitDie(asked, 7);
    expect(bad.message).toContain('entre 1 y 6');
    expect(bad.request).not.toBeNull();
  });

  it('cambiar a automático con un dado pedido resuelve la operación', () => {
    const asked = performAction(
      setDiceMode(startPlay(fake(0, false), createDiceSetup(3)), 'manual'),
      'roll',
    );
    const auto = setDiceMode(asked, 'auto');
    expect(auto.request).toBeNull();
    expect(total(auto.session)).toBeGreaterThan(0);
  });

  it('una acción ilegal deja aviso y no cambia la sesión', () => {
    const start = startPlay(fake(0, true), createDiceSetup(1));
    const state = performAction(start, 'otra');
    expect(state.message).toBe('no');
    expect(state.pending).toBeNull();
  });

  it('DiceRequestError es el error que el motor lanza', () => {
    expect(new DiceRequestError(6, 'x').sides).toBe(6);
  });
});
