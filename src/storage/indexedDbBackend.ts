import type { GameBackend } from './GameBackend.types';

const STORE = 'games';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('uboot-corvette', 1);
    request.onupgradeneeded = () =>
      request.result.createObjectStore(STORE, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function wrap<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function store(mode: IDBTransactionMode): Promise<IDBObjectStore> {
  const db = await openDb();
  return db.transaction(STORE, mode).objectStore(STORE);
}

/** Partidas en IndexedDB del navegador (clave: id). */
export function indexedDbBackend(): GameBackend {
  return {
    all: async () => wrap((await store('readonly')).getAll()),
    put: async (record) => void (await wrap((await store('readwrite')).put(record))),
    remove: async (id) => void (await wrap((await store('readwrite')).delete(id))),
  };
}
