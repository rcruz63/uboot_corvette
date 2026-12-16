# Uboot Corvette

Versión web personal de dos libro-juegos en solitario: Lone U-Boat (submarino
alemán) y Lone Corvette (corbeta aliada). Es de uso personal y sin fin comercial.

## Cómo ejecutarlo

```
npm install
npm run dev      # servidor local
npm run check    # pruebas, lint, formato, tipos y reglas del repo
```

## Jugar

```
VITE_DEV_CONTENT=1 npm run dev -- --host 127.0.0.1   # contenido local sin cifrar (solo desarrollo)
npm run encrypt && npm run build && npm run preview -- --host 127.0.0.1   # versión cifrada, pide contraseña
```

En la pantalla de entrada pon un nombre (separa tus partidas) y la contraseña del contenido.

## Contenido cifrado y login

Los libros son de pago y el repo es público, así que el contenido (reglas en español,
tablas, datos de misión, lore) se sube **solo cifrado** en `content/*.enc`.

```
CONTENT_PASSPHRASE='la-clave' npm run encrypt   # content-src/ -> content/*.enc
npm run encrypt                                  # sin variable: la pide por terminal
```

- Formato: AES-256-GCM, clave por PBKDF2-SHA256 (600 000 vueltas), sal e IV nuevos en cada
  archivo, cabecera versionada y autenticada. La contraseña no se guarda en ningún sitio.
- Un «usuario» es solo un nombre para separar las partidas guardadas. La **contraseña** es la
  clave que descifra el contenido.
- Límite honesto: un login solo en el navegador **no es seguridad de servidor**. Protege el
  texto de los libros, no el código. Si se pierde la contraseña, el contenido no se recupera.
- Desarrollo sin cifrar: `VITE_DEV_CONTENT=1 npm run dev` lee `content-src/` directo. Solo
  funciona con `npm run dev`; el build de producción lo ignora.
- Para pruebas manuales usa una contraseña de prueba y **no subas** esos `.enc`.

## Aviso

El contenido de los libros (reglas, tablas, mapas, imágenes) **no está en este
repositorio**. Los PDF no se versionan y el contenido extraído solo se sube cifrado.
Hace falta tener los libros y la contraseña para jugar.
