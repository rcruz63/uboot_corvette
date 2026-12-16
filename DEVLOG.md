# DEVLOG

Diario de decisiones. Reglas en `.kiro/steering/devlog.md`.

## Registro

### 2026-12-16 - Motor de Lone U-Boat (primera entrega)

**Qué pasó**: `src/engine/hex` (vecinos, distancia, rayos, línea de visión, rumbo), dados manuales con `DiceRequestError` y tipos de eventos en `src/engine`. En `src/games/uboat`: estado inmutable, fases 1-6, acciones con coste de AP, torpedos, cañón, escoltas, B24, sucesos, victoria y derrota, `legalActions`, `applyAction`, `resolveAutomatic`, guardar y restaurar con zod. Las tablas y las 10 misiones están en `content-src/data/uboat/*.json` (no se sube) y se validan al cargar. Pruebas con datos inventados en `tests/games` y con los reales en `tests/real` (se saltan sin `content-src`, p. ej. en CI).
**Por qué importa**: la lógica es nuestra y los datos de pago no entran en git. Las propiedades (acciones legales, misma semilla igual resultado, guardar y cargar, estado válido) pasan en las 10 misiones.
**Qué aprendimos**: los dados manuales funcionan por reintento: si faltan valores se lanza `DiceRequestError` y nada cambia. Falta: tierra y mar poco profundo de los mapas (listas vacías), los casos del vídeo que dependen de posiciones no dadas, y UI de eventos con catálogo de textos. Dudas nuevas: `content-src/rules/dudas-motor.es.md` (DUDA-MOTOR 1-9). Sin dependencias nuevas.

### 2026-12-16 - Esqueleto del proyecto y comprobaciones

**Qué pasó**: Vite + TypeScript estricto, Vitest, fast-check, zod, ESLint y Prettier. Dados con semilla (mulberry32, estado serializable) y cola de valores manuales en `src/engine`. Scripts `check-file-length`, `check-nesting` (usa el compilador de TypeScript) y `check-no-plain-content`, cada uno con prueba. Flujo de GitHub Pages sin ejecutar aún.
**Por qué importa**: `npm run check` ya vigila tamaño, anidación y contenido de pago desde el primer día.
**Qué aprendimos**: los callbacks de `.map/.filter` cuentan como bucles para la regla de anidación. Dependencias nuevas: vite, vitest, fast-check, zod, typescript, eslint, typescript-eslint, prettier, @types/node (zod aún sin usar, queda para validar partidas guardadas).

### 2026-12-16 - Reglas de desarrollo iniciales

**Qué pasó**: se crearon `AGENTS.md` y `.kiro/steering/`, adaptados de otro proyecto del autor y pasados a TypeScript.
**Por qué importa**: archivos pequeños, sin anidación y con comentarios para personas mantienen el motor fácil de revisar.
**Qué aprendimos**: el repo es público, así que el contenido de los libros irá cifrado (ver `content-protection.md`).
