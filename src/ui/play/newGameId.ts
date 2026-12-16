/** Id único de partida guardada. */
export function newGameId(): string {
  return crypto.randomUUID();
}
