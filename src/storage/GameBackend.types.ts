/** Lo mínimo que el almacén necesita de la base de datos; así se prueba sin navegador. */
export interface GameBackend {
  all(): Promise<readonly unknown[]>;
  put(record: unknown): Promise<void>;
  remove(id: string): Promise<void>;
}
