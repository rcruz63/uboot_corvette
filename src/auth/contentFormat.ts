// Formato de los archivos content/*.enc (ver scripts/lib/encryptContent.mjs, que escribe lo mismo).
// "UBC1" | versión(1) | iteraciones PBKDF2 (u32 BE) | sal(16) | IV(12) | cifrado + etiqueta GCM.
export const MAGIC = [0x55, 0x42, 0x43, 0x31] as const;
export const FORMAT_VERSION = 1;
export const HEADER_LENGTH = 9;
export const SALT_LENGTH = 16;
export const IV_LENGTH = 12;
export const TAG_LENGTH = 16;
// Tope de iteraciones: una cabecera manipulada no puede bloquear el navegador (el AAD la
// autentica, pero se comprueba antes de gastar CPU).
export const MIN_ITERATIONS = 10_000;
export const MAX_ITERATIONS = 5_000_000;
