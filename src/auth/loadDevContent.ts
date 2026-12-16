import type { ContentFiles } from './content.types';

/**
 * Solo en `npm run dev` con VITE_DEV_CONTENT=1: lee content-src/ sin cifrar. La condición va
 * escrita aquí, con `import.meta.env.DEV` literal, para que Vite elimine toda la rama (y el
 * módulo devContent con el texto de los libros) del build de producción.
 */
export async function loadDevContent(): Promise<ContentFiles | null> {
  if (import.meta.env.DEV && import.meta.env.VITE_DEV_CONTENT === '1') {
    return (await import('./devContent')).devContent();
  }
  return null;
}
