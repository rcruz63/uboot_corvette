/** "4. Fase 1: U-Boat (p. 9)" -> "4-fase-1-u-boat-p-9". Sin tildes, para ids estables. */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
