# AGENTS.md

Instrucciones para cualquier agente que trabaje en este repositorio. El detalle
está en `.kiro/steering/`. Lee siempre `architecture-golden-rule.md` y `code-style.md`.

## Proyecto

Versión web personal de dos libro-juegos en solitario: Lone U-Boat (submarino
alemán) y Lone Corvette (corbeta aliada). Una sola app, dos juegos. Sin fin
comercial. El juego digital debe sentirse igual que el de papel.
Texto del juego en inglés (como los libros). Comentarios y `/docs` en español.

## Reglas duras

1. **El motor es puro y determinista.** Sin I/O, sin DOM, sin `Math.random`.
   Los dados entran por una función inyectada con semilla.
2. Paquetes: `engine` (reglas), `games` (datos de cada juego), `storage`
   (partidas), `auth` (acceso y cifrado), `ui` (pantalla).
3. TypeScript con `strict: true`. Nada de `any` salvo en una frontera documentada.
4. Archivos de menos de **200 líneas** (objetivo 150). Funciones de 15 a 25 líneas.
5. **Cero bucles anidados** y **cero `if` anidados**. Usa retornos tempranos.
6. Una función exportada por archivo. El archivo se llama como la función.
7. Comentarios en español con `//` o TSDoc, que explican el PORQUÉ.
   Identificadores en inglés claro.
8. Cada cambio en `engine/` lleva pruebas unitarias y pruebas de propiedades.
9. Una tarea está hecha solo si `npm run check` pasa.
10. **Nunca** subas los PDF, su texto sin cifrar, ni secretos. Ver `content-protection.md`.
11. Nunca añadas `.kiro` a `.gitignore`.
12. Tras cada hito o decisión, añade una entrada corta a `DEVLOG.md`.
13. Commits pequeños y frecuentes. No hagas push a `main` sin que te lo pidan.
14. La mecánica y las tiradas son las del libro, sin cambios; los gráficos y
    animaciones (movimiento de fichas, explosiones) pueden mejorar, pero nunca
    cambiar reglas. La UI muestra siempre un panel lateral con las reglas en
    español, cada tirada y la regla aplicada; los dados pueden ser automáticos
    o introducidos a mano por el jugador.

## Comandos

`npm install` | `npm run check` | `npm test` | `npm run lint` | `npm run typecheck`

## Dónde mirar

- Reglas de los libros: `docs/` (PDF, no versionados) y `docs/rules/*.es.md` (resúmenes propios).
- Decisiones: `docs/adr/`.
- Diario de trabajo: `DEVLOG.md`.
