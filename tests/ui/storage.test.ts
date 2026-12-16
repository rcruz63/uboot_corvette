import { describe, expect, it } from 'vitest';
import { deleteGame } from '../../src/storage/deleteGame';
import { exportGame } from '../../src/storage/exportGame';
import { importGame } from '../../src/storage/importGame';
import { listGames } from '../../src/storage/listGames';
import { memoryBackend } from '../../src/storage/memoryBackend';
import { saveGame } from '../../src/storage/saveGame';
import type { SavedGame } from '../../src/storage/savedGame.schema';

const game = (id: string, user: string, updatedAt: number): SavedGame => ({
  id,
  user,
  game: 'uboat',
  missionId: 2,
  name: 'Falsa',
  createdAt: 1,
  updatedAt,
  turn: 3,
  state: '{}',
  seeded: { seed: 1, state: 2, rollCount: 3 },
  diceMode: 'auto',
  manualQueue: [],
});

describe('almacén de partidas', () => {
  it('guarda, lista por usuario (más reciente primero) y borra', async () => {
    const db = memoryBackend();
    await saveGame(db, game('a', 'ana', 1));
    await saveGame(db, game('b', 'ana', 5));
    await saveGame(db, game('c', 'luis', 9));
    expect((await listGames(db, 'ana')).games.map((g) => g.id)).toEqual(['b', 'a']);
    await deleteGame(db, 'b');
    expect((await listGames(db, 'ana')).games.map((g) => g.id)).toEqual(['a']);
  });

  it('guardar y cargar no cambia la partida', async () => {
    const db = memoryBackend();
    await saveGame(db, game('a', 'ana', 1));
    expect((await listGames(db, 'ana')).games[0]).toEqual(game('a', 'ana', 1));
  });

  it('un registro corrupto se cuenta, no se oculta ni se rompe la lista', async () => {
    const db = memoryBackend();
    await db.put({ id: 'x', user: 'ana', game: 'otro' });
    await saveGame(db, game('a', 'ana', 1));
    const list = await listGames(db, 'ana');
    expect(list.corrupt).toBe(1);
    expect(list.games).toHaveLength(1);
  });

  it('no guarda algo inválido', async () => {
    await expect(
      saveGame(memoryBackend(), { ...game('a', 'ana', 1), turn: 1.5 }),
    ).rejects.toThrow();
  });
});

describe('exportar e importar', () => {
  it('ida y vuelta con id nuevo y el usuario que importa', () => {
    const text = exportGame(game('a', 'ana', 1));
    const back = importGame(text, 'luis', 'nuevo');
    expect(back).toEqual({ ...game('a', 'ana', 1), id: 'nuevo', user: 'luis' });
  });

  it('rechaza archivos que no son una partida', () => {
    expect(() => importGame('{"x":1}', 'luis', 'n')).toThrow();
    expect(() => importGame('no es json', 'luis', 'n')).toThrow();
  });
});
