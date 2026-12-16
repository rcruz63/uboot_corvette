---
inclusion: always
---

# Flujo de git

- **Conventional Commits:** `feat:`, `fix:`, `docs:`, `test:`, `refactor:`,
  `chore:`, `ci:`. Asunto en inglés, imperativo, máximo 72 caracteres.
- **Commits pequeños y frecuentes:** una idea por commit. Nunca mezcles
  refactor con funcionalidad.
- Ejecuta `npm run check` antes de cada commit. No hagas commit con fallos.
- **Nunca subas:** los PDF, texto de los libros sin cifrar, `.env`, claves,
  partidas guardadas. Revisa `git status` antes de `git add`.
- Usa `git add <archivos>` con nombres concretos, no `git add .`.
- No hagas push a `main` sin que te lo pidan. No hagas force-push.
- Nunca añadas `.kiro` ni sus subcarpetas a `.gitignore`.
