/** Una sección del panel de reglas (un `##` del resumen en español, con sus `###` dentro). */
export interface Section {
  /** Estable entre ejecuciones: "archivo#titulo-en-minusculas". */
  readonly id: string;
  /** Nombre del archivo sin extensión, p. ej. "uboat" o "tablas-corvette". */
  readonly file: string;
  readonly title: string;
  /** Markdown de la sección, sin la línea del título. */
  readonly body: string;
}
