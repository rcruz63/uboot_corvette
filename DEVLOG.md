# DEVLOG

Diario de decisiones. Reglas en `.kiro/steering/devlog.md`.

## Registro

### 2026-12-16 - Pantalla de Lone Corvette (fase 4)

**Qué pasó**: Corvette reutiliza mapa, registro, dados, panel de reglas, partidas guardadas y barra de acciones a través del contrato `GameSession` (`src/ui/game/corvette`: acciones, mapa por columnas no rectangular, estado, plantillas de traducción). Probada con Playwright en las dos versiones (dev y build cifrado) hasta fin de partida.
**Por qué importa**: solo cambian mapa, acciones y estado; el resto es común.
**Qué aprendimos**: jugada solo de principio a fin con acciones simples, no con una partida larga pensada. Faltan plantillas para algunas frases raras (se ven en inglés, sin inventar) y revisar el mapa de Corvette contra el libro (la rejilla sale de `columns`).

### 2026-12-16 - UI de Lone U-Boat jugable (fases 2 y 3)

**Qué pasó**: app en TypeScript puro con Vite, sin framework (la UI solo pinta y envía acciones; un `h()` de 15 líneas basta). Login, lista de partidas (nueva, continuar, borrar, exportar, importar; IndexedDB validada con zod en `src/storage`), nueva partida con la descripción de la misión, y partida con mapa SVG propio (hex flat-top A-I, mar, poco profundo, tierra, ancla, salida, rutas, fichas que se deslizan y explosión simple, todo desactivado con `prefers-reduced-motion`), acciones de `legalActions`, estado, dados automáticos o manuales (el `DiceRequestError` abre el campo «introduce 1d6 para…» y repite la operación; se puede cambiar de modo en cualquier momento), registro de tiradas con enlace a la regla y panel de reglas con búsqueda. Contrato `GameSession` para que Corvette reutilice todo. Textos en `src/ui/i18n`; los resultados del motor (inglés) se traducen con plantillas en `eventPatterns*`. Dependencia nueva: `happy-dom` (solo pruebas, para la prueba de humo con DOM).
**Por qué importa**: se juega una misión de U-Boat de punta a punta en pantalla, también con el build cifrado (comprobado con Playwright contra `vite preview`, contraseña de prueba, `content/` no subido).
**Qué aprendimos**: (1) un `import()` dinámico detrás de una función normal NO se elimina del build: el modo local sin cifrar dejó 160 kB de texto de los libros en `dist/`. Se arregló con `loadDevContent` (condición `import.meta.env.DEV` literal) y `scripts/check-dist-clean.mjs`, que ahora corre en `npm run build`. (2) Los libros no traen texto narrativo por misión: solo título, objetivo y notas, más el «Background» general. El lore en `content-src/data/lore/*.es.json` lo redacté con palabras propias a partir de eso; la ambientación por misión (p. ej. «escolta algo más cerca») es mía. Pendiente: revisar el tono con el dueño. (3) Enlaces regla-registro: las 26 reglas de U-Boat y las 26 de Corvette enlazan a la sección `##` que las contiene (granularidad gruesa; no hay `###` para cada una). Huecos: ninguno sin enlace; si cambia un título numerado hay que actualizar `ruleLinks.*.ts`. (4) Faltan plantillas para algunas frases del daño al U-Boat (se ven en inglés). Falta: pantalla de Corvette (fase 4), `showPlay` es largo (>25 líneas) y debería dividirse, ayuda de teclado más allá de botones nativos y foco.

### 2026-12-16 - Fase 1 de la UI: cifrado del contenido y cargador

**Qué pasó**: `scripts/encrypt-content.mjs` convierte `content-src/` (`.md` y `.json`) en tres paquetes cifrados: `content/uboat.enc`, `content/corvette.enc` y `content/common.enc`. AES-256-GCM, clave PBKDF2-SHA256 (600 000 vueltas), sal e IV aleatorios por archivo y cabecera versionada que va como dato autenticado. `src/auth` descifra con Web Crypto y valida con zod. Contraseña por `CONTENT_PASSPHRASE` o por terminal. `check-no-plain-content` ahora exige que `content/` solo tenga `.enc` y que empiecen por la marca `UBC1`. Modo local sin cifrar: solo con `npm run dev` y `VITE_DEV_CONTENT=1`.
**Por qué importa**: el repo es público y los libros son de pago. Un login solo en el navegador no es seguridad de servidor; protege el texto, no el código.
**Qué aprendimos**: contraseña errónea y archivo manipulado dan el mismo error (GCM no los distingue). Las iteraciones se acotan antes de derivar, para que una cabecera falsa no bloquee el navegador. Sin dependencias nuevas.

### 2026-12-16 - Motor de Lone Corvette (primera entrega)

**Qué pasó**: en `src/games/corvette`: estado inmutable (corbeta, mercantes con PC, U-Boats DL1-3 con dañado/superficie, track DL0, Heinkel, humo), las 6 fases, acciones con coste de AP (MOVE, TURN, DEPTH CHARGE, cañón de 4" con su arco de 120°, DETECTION, REPAIR, AA, humo), embestida, U-Boats por tablas (DL3, DL1-2, torpedos con seguimiento de línea, DL0), Heinkel, sucesos, victoria y derrota por misión, `legalActions`, `applyAction`, `resolveAutomatic` y guardar/restaurar con zod. Antes, un refactor sin cambio de comportamiento: `rollDice`, `logEvent`, `pickAtRandom` e `idSet` pasaron de `games/uboat` a `src/engine` (las 76 pruebas de U-Boat siguen verdes). Tablas y las 10 misiones en `content-src/data/corvette/*.json` (no se sube). Pruebas: datos inventados en `tests/games/corvette`, datos reales y casos C01-C27 del vídeo (Misión 7, dados forzados) en `tests/real/corvette`.
**Por qué importa**: el motor de Corvette comparte dados, registro de eventos y hexes con U-Boat; la lógica es nuestra y los datos de pago no entran en git. Las propiedades (acción ilegal nunca ofrecida, misma semilla igual resultado, guardar y cargar, estado válido) pasan también en las 10 misiones reales.
**Qué aprendimos**: la detección de la Fase 1 puede pedir una decisión al jugador a mitad de fase (varios candidatos), así que el motor guarda los dados pendientes en el estado (`detectionQueue`, `pending`). Dudas nuevas: `content-src/rules/dudas-motor-corvette.es.md` (DUDA-MOTOR-C 1-17). No cubierto: casos C14, C15, C22 y C23 del vídeo (dependen de posiciones no dadas), tripulantes KIA con datos reales, UI y catálogo de textos. Sin dependencias nuevas.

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
