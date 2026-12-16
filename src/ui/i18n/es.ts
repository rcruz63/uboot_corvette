import { esApp } from './es.app';
import { esPlay } from './es.play';
import { esUboat } from './es.uboat';

/** Catálogo completo de textos. Las claves son planas y el tipo `TextKey` las comprueba. */
export const es = { ...esApp, ...esPlay, ...esUboat } as const;
export type TextKey = keyof typeof es;
