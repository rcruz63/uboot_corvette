import type { GameBackend } from './GameBackend.types';

/** Base de datos en memoria: para pruebas. */
export function memoryBackend(): GameBackend {
  const rows = new Map<string, unknown>();
  return {
    all: async () => [...rows.values()],
    put: async (record) => {
      rows.set((record as { id: string }).id, structuredClone(record));
    },
    remove: async (id) => {
      rows.delete(id);
    },
  };
}
