---
inclusion: always
---

# Estructura y stack

## Stack
TypeScript estricto, Vite, Vitest, fast-check, zod, ESLint, Prettier.
Salida estática para GitHub Pages. Partidas en `IndexedDB` del navegador, con
exportar e importar a archivo. Cifrado con Web Crypto (AES-GCM).

## Carpetas
```
src/
  engine/        reglas comunes, puras (dados, turnos, tablas, mapa)
  games/
    uboat/       datos y reglas del submarino
    corvette/    datos y reglas de la corbeta
  storage/       guardar, cargar, exportar, importar partidas
  auth/          login y descifrado del contenido
  ui/            pantallas y componentes
content/         contenido cifrado (sí se sube)
content-src/     contenido sin cifrar (NO se sube)
docs/            PDF (no se suben), rules/, adr/
scripts/         comprobaciones y cifrado
tests/           refleja src/
```

## Convenciones de nombre
Un archivo por función exportada, con el mismo nombre: `rollDice.ts`.
Tipos compartidos en archivos `*.types.ts` pequeños.
