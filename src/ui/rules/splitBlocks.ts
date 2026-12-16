export type Block =
  | { readonly kind: 'heading'; readonly level: number; readonly text: string }
  | {
      readonly kind: 'list';
      readonly ordered: boolean;
      readonly items: readonly string[];
    }
  | { readonly kind: 'table'; readonly rows: readonly (readonly string[])[] }
  | { readonly kind: 'p'; readonly text: string };

const HEADING = /^(#{1,6}) (.+)$/;
const BULLET = /^\s*[-*] (.+)$/;
const NUMBERED = /^\s*\d+[.)] (.+)$/;
const TABLE_ROW = /^\s*\|(.+)\|\s*$/;
const TABLE_RULER = /^[\s|:-]+$/;

function cells(line: string): string[] {
  return (TABLE_ROW.exec(line)?.[1] ?? '').split('|').map((c) => c.trim());
}

function lineToBlock(line: string): Block | null {
  const heading = HEADING.exec(line);
  if (heading)
    return {
      kind: 'heading',
      level: (heading[1] as string).length,
      text: heading[2] as string,
    };
  const bullet = BULLET.exec(line);
  if (bullet) return { kind: 'list', ordered: false, items: [bullet[1] as string] };
  const numbered = NUMBERED.exec(line);
  if (numbered) return { kind: 'list', ordered: true, items: [numbered[1] as string] };
  if (TABLE_ROW.test(line))
    return TABLE_RULER.test(line) ? null : { kind: 'table', rows: [cells(line)] };
  return line.trim() ? { kind: 'p', text: line.trim() } : null;
}

function replaceLast(blocks: Block[], block: Block): Block[] {
  return [...blocks.slice(0, -1), block];
}

function merge(blocks: Block[], block: Block): Block[] {
  const last = blocks[blocks.length - 1];
  if (last?.kind === 'list' && block.kind === 'list' && last.ordered === block.ordered) {
    return replaceLast(blocks, { ...last, items: [...last.items, ...block.items] });
  }
  if (last?.kind === 'table' && block.kind === 'table') {
    return replaceLast(blocks, { ...last, rows: [...last.rows, ...block.rows] });
  }
  if (last?.kind === 'p' && block.kind === 'p') {
    return replaceLast(blocks, { kind: 'p', text: `${last.text} ${block.text}` });
  }
  return [...blocks, block];
}

function parseGroup(group: string): Block[] {
  return group
    .split('\n')
    .map(lineToBlock)
    .filter((b): b is Block => b !== null)
    .reduce(merge, [] as Block[]);
}

/** Trocea el markdown en bloques: títulos, listas, tablas y párrafos. Líneas en blanco separan párrafos. */
export function splitBlocks(markdown: string): readonly Block[] {
  return markdown.split(/\n\s*\n/).flatMap(parseGroup);
}
