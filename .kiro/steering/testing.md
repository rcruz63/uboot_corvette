---
inclusion: always
---

# Pruebas y definición de hecho

## Herramientas
Vitest para pruebas unitarias, fast-check para propiedades, ESLint, Prettier, `tsc`.

## Pruebas obligatorias
- Todo cambio en `engine/` lleva una prueba unitaria y una de propiedades.
  Ejemplos de propiedades: nunca se ofrece una acción ilegal; con la misma
  semilla y las mismas acciones el resultado es idéntico; guardar y cargar una
  partida no cambia el estado; el estado nunca queda inválido.
- Cada regla del libro tiene al menos un caso de prueba con ejemplo concreto,
  idealmente tomado de un ejemplo del propio libro o del vídeo.
- Pruebas deterministas: dados con semilla, sin red, sin reloj real.
- Los archivos de prueba reflejan los de código: `tests/engine/rollDice.test.ts`.

## Una tarea está hecha solo si pasa todo
```
npm test
npm run lint
npm run format:check
npm run typecheck
npm run scripts    # tamaño de archivo, bucles anidados, if anidados, contenido sin cifrar
```
`npm run check` ejecuta todo. Si algo no puede ejecutarse, la tarea sigue
abierta y se dice por qué.

## Propiedades
Usa `fc.assert(..., { numRuns: 100 })`. Un contraejemplo que falla se fija como
caso fijo antes de corregir el fallo, y se anota en `DEVLOG.md`.
