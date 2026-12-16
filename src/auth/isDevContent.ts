/** El modo local sin cifrar exige `npm run dev` Y VITE_DEV_CONTENT=1: nunca en producción. */
export function isDevContent(): boolean {
  return import.meta.env.DEV && import.meta.env.VITE_DEV_CONTENT === '1';
}
