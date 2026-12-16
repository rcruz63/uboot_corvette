---
inclusion: always
---

# Regla de oro: el motor manda y es determinista

No hay IA en este proyecto. El juego es determinista: solo el jugador elige.
Lo demás (enemigos, mercantes, escoltas, clima, eventos) sigue las tablas y
reglas del libro, igual que en papel.

## Capas
```
ui  ->  engine  <-  games (datos)
         ^
storage, auth
```
- `engine` no importa `ui`, `storage` ni `auth`. No usa DOM, red, reloj ni `Math.random`.
- `games/uboat` y `games/corvette` son datos y reglas propias de cada libro.
  Lo común (dados, turnos, tablas, mapa) vive en `engine/` y se comparte.
- `ui` solo muestra el estado y envía acciones. No decide reglas.

## El motor ofrece tres cosas
1. `legalActions(state)`: lista de acciones permitidas ahora. La UI solo muestra esas.
2. `applyAction(state, action, dice)`: devuelve un estado nuevo o un error tipado.
3. `resolveAutomatic(state, dice)`: juega por el enemigo y los mercantes
   siguiendo las tablas del libro, hasta que el jugador deba decidir.

## Dados
Los dados llegan por una interfaz `Dice` inyectada. Con semilla, una partida se
puede repetir exacta. Guarda la semilla y el contador de tiradas en la partida.
Así una partida guardada y recargada sigue igual.

## Fidelidad al libro
- Cada regla implementada cita la sección del libro en un comentario.
- Ante una duda de interpretación, no inventes. Anótala en `docs/rules/dudas.es.md`
  y pregunta al dueño del proyecto.
- Los gráficos pueden cambiar. La experiencia y los resultados no.

## Prohibido
- Reglas dentro de componentes de UI.
- Estado mutado en sitio.
- Resultados de dados decididos fuera de `Dice`.
