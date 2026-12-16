// El motor necesita un dado y el jugador aún no lo ha introducido: la UI lo pide y reintenta.
export class DiceRequestError extends Error {
  constructor(
    readonly sides: number,
    readonly purpose: string,
  ) {
    super(`Hace falta un d${sides} para: ${purpose}`);
    this.name = 'DiceRequestError';
  }
}
