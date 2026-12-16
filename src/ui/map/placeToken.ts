import type { Token } from '../game/GameSession.types';
import { hexCenter } from './hexCenter';

/**
 * Coloca la ficha. El movimiento suave lo hace CSS (`transition` sobre `transform`); la
 * orientación se acumula para que el giro de 6 a 1 no dé una vuelta entera hacia atrás.
 */
export function placeToken(node: SVGElement, token: Token): void {
  const { x, y } = hexCenter(token.hex);
  node.style.transform = `translate(${x}px, ${y}px)`;
  node.classList.toggle('damaged', token.damaged);
  const rot = node.querySelector<SVGElement>('.rot');
  if (!rot || token.facing === null) return;
  const previous = Number(rot.dataset.angle ?? (token.facing - 1) * 60);
  const target = (token.facing - 1) * 60;
  const delta = ((((target - previous) % 360) + 540) % 360) - 180;
  rot.dataset.angle = String(previous + delta);
  rot.style.transform = `rotate(${previous + delta}deg)`;
}
