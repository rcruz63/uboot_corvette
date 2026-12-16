---
inclusion: always
---

# Diario de trabajo: `DEVLOG.md`

`DEVLOG.md` (raíz, español) guarda las decisiones y lo aprendido.

## Cuándo escribir
1. Se termina una tarea y `npm run check` pasa.
2. Se toma una decisión de diseño o se añade una dependencia.
3. Una prueba de propiedades encuentra un fallo: anota el contraejemplo en
   palabras simples, qué regla rompía y cómo se arregló.
4. Surge una duda sobre una regla del libro y se resuelve.

## Cómo
Añade al **principio** de la sección `## Registro` (lo más nuevo primero):
`### AAAA-MM-DD - título corto`, y tres líneas breves: **Qué pasó**,
**Por qué importa**, **Qué aprendimos**.

## Estilo
Corto, claro y honesto. Sin exageraciones. Un fallo vale más que un éxito: no lo escondas.

## Tamaño
Si pasa de 180 líneas, mueve las entradas más viejas a `docs/devlog/archivo-NN.md`
y deja un enlace.
