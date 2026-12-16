// Los sets de tierra y poco profundo se cachean por misión: se consultan en cada línea de visión.
const cache = new WeakMap<readonly string[], ReadonlySet<string>>();

export function idSet(ids: readonly string[]): ReadonlySet<string> {
  const known = cache.get(ids);
  if (known) return known;
  const created = new Set(ids);
  cache.set(ids, created);
  return created;
}
