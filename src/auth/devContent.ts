// SOLO desarrollo: lee content-src/ sin cifrar. Se importa de forma dinámica detrás de
// `import.meta.env.DEV`, así que Vite no lo mete nunca en el build de producción.
import type { ContentFiles } from './content.types';

const raw = import.meta.glob('/content-src/**/*.{md,json}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function devContent(): ContentFiles {
  const entries = Object.entries(raw).map(([path, text]) => [
    path.slice('/content-src/'.length),
    text,
  ]);
  return Object.fromEntries(entries) as ContentFiles;
}
