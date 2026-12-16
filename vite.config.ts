/// <reference types="vitest/config" />
import { defineConfig } from 'vite';

// La base es configurable para GitHub Pages (ruta /<repo>/); en local es "/".
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  test: { include: ['tests/**/*.test.ts'] },
});
