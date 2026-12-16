// Detecta bucles dentro de bucles e `if` dentro de `if` con el árbol de TypeScript.
import ts from 'typescript';

const ARRAY_METHODS = [
  'map',
  'filter',
  'forEach',
  'some',
  'every',
  'find',
  'reduce',
  'flatMap',
];
const IS_LOOP = (n) =>
  ts.isForStatement(n) ||
  ts.isForInStatement(n) ||
  ts.isForOfStatement(n) ||
  ts.isWhileStatement(n) ||
  ts.isDoStatement(n);

// Un callback pasado a .map/.filter/... cuenta como un bucle más.
function isArrayCallback(node) {
  const call = node.parent;
  if (!call || !ts.isCallExpression(call) || !call.arguments.includes(node)) return false;
  return (
    ts.isPropertyAccessExpression(call.expression) &&
    ARRAY_METHODS.includes(call.expression.name.text)
  );
}

function lineOf(node, source) {
  return source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
}

function visitIf(node, ctx, walk) {
  walk(node.expression, ctx);
  walk(node.thenStatement, { ...ctx, inIf: true });
  // `else if` es una cadena plana, no anidación.
  const chained = node.elseStatement && ts.isIfStatement(node.elseStatement);
  if (node.elseStatement)
    walk(node.elseStatement, chained ? ctx : { ...ctx, inIf: true });
}

/** Devuelve [{ line, kind }] con cada anidación prohibida de `text`. */
export function findNesting(text, fileName = 'file.ts') {
  const source = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true);
  const found = [];
  const report = (node, kind) => found.push({ line: lineOf(node, source), kind });
  function walk(node, ctx) {
    if (ts.isIfStatement(node) && ctx.inIf) report(node, 'if dentro de if');
    if (ts.isIfStatement(node)) return visitIf(node, ctx, walk);
    if (IS_LOOP(node) && ctx.inLoop) report(node, 'bucle dentro de bucle');
    const isCb =
      (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) &&
      isArrayCallback(node);
    if (isCb && ctx.inLoop) report(node, 'callback de array dentro de bucle');
    const isFn = ts.isFunctionLike(node) && !isCb;
    const next = isFn
      ? { inIf: false, inLoop: false }
      : { inIf: ctx.inIf, inLoop: ctx.inLoop || IS_LOOP(node) || isCb };
    ts.forEachChild(node, (child) => walk(child, next));
  }
  walk(source, { inIf: false, inLoop: false });
  return found;
}
