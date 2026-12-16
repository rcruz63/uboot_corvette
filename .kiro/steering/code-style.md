---
inclusion: always
---

# Estilo de código

## Idioma
- Identificadores y nombres de archivo: inglés claro, sin abreviaturas crípticas.
- **Comentarios y todo lo de `/docs`: español.**
- Los comentarios explican el **porqué** (regla del libro, fórmula, motivo de diseño),
  nunca el qué. Cita la sección del libro cuando exista: `// Libro, sec. 5.2`.
  Mal: `// suma 1 al contador`.
  Bien: `// El libro obliga a repetir la tirada si el resultado es 6 (sec. 4.1).`
- Los textos de pantalla no van dentro de la lógica: usa el catálogo de textos de `ui/`.
- Documenta para personas: cada archivo empieza con un comentario de 1 a 3 líneas
  que dice para qué sirve y qué regla del libro implementa.

## Tamaño (límite duro, lo revisa `scripts/check-file-length.mjs`)
- Archivo: **máximo 200 líneas**, objetivo 150. Divide antes de añadir.
- Función: 15 a 25 líneas, una sola responsabilidad. Más largo: extrae.
- Una responsabilidad por archivo. Si necesitas "y" para describirlo, divídelo.

## Sin bucles anidados (lo revisa `scripts/check-nesting.mjs`)
Prohibido dentro de una función: `for` dentro de `for`, `while` dentro de `for`,
`.map/.filter/.forEach` dentro de un bucle o de otro callback de array.
Arreglos:
1. extraer el bucle interior a una función con nombre;
2. construir un `Map` por id en vez de buscar dos veces;
3. usar una utilidad pequeña y probada (`some`, `reduce`, `flatMap`).

## Sin `if` anidados
Prohibido un `if` dentro de otro `if`. Arreglos:
1. **retorno temprano** (guard clauses) al principio de la función;
2. extraer la condición a una función con nombre (`canFireTorpedo(state)`);
3. tabla de búsqueda (`Record`/`Map`) en vez de cadenas de `if/else`.
Evita también los ternarios anidados.

## Tipos
- `strict: true`, `noUncheckedIndexedAccess: true`. Sin `any` ni `as` sin motivo escrito.
- Estado inmutable: `readonly`, `as const`, funciones que devuelven un estado nuevo.
- Uniones literales o `enum` de cadenas para fases, acciones y tipos de barco.
- Datos externos (partidas guardadas, archivos de contenido) se validan con un
  esquema (zod) en la frontera. Nunca se asumen correctos.

## Errores
Errores de dominio tipados en `engine`. La capa `ui` los traduce a mensajes.
Nunca tragues una excepción en silencio.

## Dependencias
Pocas y justificadas. Anota cada una nueva en `DEVLOG.md`.
