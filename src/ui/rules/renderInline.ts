import { h } from '../dom/h';

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/;

function toNode(piece: string): Node | string {
  if (piece.startsWith('**')) return h('strong', {}, piece.slice(2, -2));
  if (piece.startsWith('`')) return h('code', {}, piece.slice(1, -1));
  if (piece.startsWith('*')) return h('em', {}, piece.slice(1, -1));
  return piece;
}

/** Negrita, cursiva y código en línea. Todo entra como texto: no se interpreta HTML. */
export function renderInline(text: string): readonly (Node | string)[] {
  return text
    .split(TOKEN)
    .filter((piece) => piece.length > 0)
    .map(toNode);
}
