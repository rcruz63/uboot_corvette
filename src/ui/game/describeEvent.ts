import type { GameEvent } from '../../engine';
import { translateResult } from './translateResult';

/** Texto del evento en español (el motor escribe el resultado en inglés, como el libro). */
export function describeEvent(event: GameEvent): string {
  return translateResult(event.result);
}
