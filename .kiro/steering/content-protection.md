---
inclusion: always
---

# Protección del contenido de pago

El repositorio es público. Los libros son de pago. El código puede ser público;
el contenido de los libros no.

## Qué es contenido protegido
Texto de reglas, tablas, mapas, imágenes, nombres de fichas y cualquier dato
copiado o traducido de los PDF.

## Reglas
1. Los PDF viven en `docs/` y están en `.gitignore`. Nunca se versionan.
2. El contenido extraído se guarda **cifrado** (AES-GCM, clave derivada de la
   contraseña con PBKDF2 o Argon2) en `content/*.enc`. Solo esos archivos se suben.
3. El texto sin cifrar solo existe en local, en `content-src/` (en `.gitignore`)
   y en memoria del navegador tras el login.
4. Un script `scripts/encrypt-content.mjs` convierte `content-src/` en `content/`.
5. Un test falla si encuentra en el repo texto de `content-src/` sin cifrar.
6. La contraseña nunca se guarda en el repo ni en el código.
7. Los resúmenes propios en `docs/rules/*.es.md` describen la mecánica con
   palabras nuestras y sin copiar párrafos largos del libro.

## Límite honesto
El cifrado protege el contenido, no el código. Un login solo en el navegador no
es seguridad de servidor. Si se pierde la contraseña, el contenido no se recupera.
