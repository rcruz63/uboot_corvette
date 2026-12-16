// Errores de dominio del cargador de contenido; la UI los traduce a mensajes.
export type ContentErrorCode =
  | 'unsupported_format'
  | 'wrong_password_or_corrupt'
  | 'invalid_content'
  | 'not_available';

export class ContentError extends Error {
  constructor(
    readonly code: ContentErrorCode,
    detail = '',
  ) {
    super(`${code}${detail ? `: ${detail}` : ''}`);
    this.name = 'ContentError';
  }
}
