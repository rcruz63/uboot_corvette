// URLs de los paquetes cifrados de content/ (Vite los copia al build con nombre con hash).
const found = import.meta.glob('/content/*.enc', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** Nombre del paquete ("uboat") -> URL del archivo .enc. Vacío si no se ha generado content/. */
export function encryptedUrls(): Readonly<Record<string, string>> {
  const entries = Object.entries(found).map(([path, url]) => [path.slice(9, -4), url]);
  return Object.fromEntries(entries) as Readonly<Record<string, string>>;
}
