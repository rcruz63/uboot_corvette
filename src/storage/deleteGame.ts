import type { GameBackend } from './GameBackend.types';

export async function deleteGame(backend: GameBackend, id: string): Promise<void> {
  await backend.remove(id);
}
