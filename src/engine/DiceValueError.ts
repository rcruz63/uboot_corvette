// Error de dominio: valor de dado o número de caras que el libro no permite.
export class DiceValueError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DiceValueError';
  }
}
