# DEVLOG

Diario de decisiones. Reglas en `.kiro/steering/devlog.md`.

## Registro

### 2026-12-16 - Esqueleto del proyecto y comprobaciones

**Qué pasó**: Vite + TypeScript estricto, Vitest, fast-check, zod, ESLint y Prettier. Dados con semilla (mulberry32, estado serializable) y cola de valores manuales en `src/engine`. Scripts `check-file-length`, `check-nesting` (usa el compilador de TypeScript) y `check-no-plain-content`, cada uno con prueba. Flujo de GitHub Pages sin ejecutar aún.
**Por qué importa**: `npm run check` ya vigila tamaño, anidación y contenido de pago desde el primer día.
**Qué aprendimos**: los callbacks de `.map/.filter` cuentan como bucles para la regla de anidación. Dependencias nuevas: vite, vitest, fast-check, zod, typescript, eslint, typescript-eslint, prettier, @types/node (zod aún sin usar, queda para validar partidas guardadas).

### 2026-12-16 - Reglas de desarrollo iniciales

**Qué pasó**: se crearon `AGENTS.md` y `.kiro/steering/`, adaptados de otro proyecto del autor y pasados a TypeScript.
**Por qué importa**: archivos pequeños, sin anidación y con comentarios para personas mantienen el motor fácil de revisar.
**Qué aprendimos**: el repo es público, así que el contenido de los libros irá cifrado (ver `content-protection.md`).
