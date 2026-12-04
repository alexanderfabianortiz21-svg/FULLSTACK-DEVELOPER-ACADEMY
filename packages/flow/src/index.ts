export type Value = number | string | boolean;
export type Expr =
  | { k: 'lit'; v: Value } | { k: 'var'; n: string }
  | { k: 'un'; op: '-' | 'NO'; a: Expr } | { k: 'bin'; op: string; a: Expr; b: Expr };
interface Base { id: number; line: number; text: string }
export type Stmt = Base & (
  | { k: 'asigna'; n: string; e: Expr }
  | { k: 'leer'; names: string[] }
  | { k: 'escribir'; parts: Expr[] }
  | { k: 'si'; c: Expr; a: Stmt[]; b: Stmt[] }
  | { k: 'mientras'; c: Expr; body: Stmt[] }
  | { k: 'para'; n: string; from: Expr; to: Expr; step: Expr; body: Stmt[] }
  | { k: 'repetir'; c: Expr; body: Stmt[] });
export interface Program { name: string; body: Stmt[] }

export class PseudoError extends Error {
  line: number;
  constructor(message: string, line: number) { super(message); this.line = line; }
}

// ------------------------------------------------------------- expresiones
type Tok = { t: 'num' | 'str' | 'id' | 'op'; v: string };
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function lex(src: string, line: number): Tok[] {
  const out: Tok[] = [];
  const re = /\s*(?:(\d+(?:\.\d+)?)|"([^"]*)"|'([^']*)'|([\p{L}_][\p{L}\p{N}_]*)|(<=|>=|<>|!=|==|[-+*/%^()<>=]))/uy;
  while (re.lastIndex < src.length) {
    if (!src.slice(re.lastIndex).trim()) break;
    const at = re.lastIndex;
    const m = re.exec(src);
    if (!m) throw new PseudoError(`No entiendo "${src.slice(at).trim()}". ¿Falta cerrar unas comillas?`, line);
    if (m[1] !== undefined) out.push({ t: 'num', v: m[1] });
    else if (m[2] !== undefined || m[3] !== undefined) out.push({ t: 'str', v: (m[2] ?? m[3])! });
    else if (m[4] !== undefined) out.push({ t: 'id', v: m[4] });
    else out.push({ t: 'op', v: m[5]! });
  }
  return out;
}
const LEVELS: string[][] = [['o'], ['y'], ['=', '<>', '<', '>', '<=', '>='], ['+', '-'], ['*', '/', '%'], ['^']];

function parseExpr(src: string, line: number): Expr {
  if (!src.trim()) throw new PseudoError('Aquí falta un valor o una expresión.', line);
  const toks = lex(src, line);
  let i = 0;
  const opAt = (): string | null => {
    const t = toks[i];
    if (!t) return null;
    if (t.t === 'op') return t.v === '==' ? '=' : t.v === '!=' ? '<>' : t.v;
    if (t.t === 'id') { const f = fold(t.v); return f === 'mod' ? '%' : f === 'y' || f === 'o' ? f : null; }
    return null;
  };
  const level = (n: number): Expr => {
    if (n === LEVELS.length) return unary();
    if (n === 2 && toks[i]?.t === 'id' && fold(toks[i]!.v) === 'no') { i++; return { k: 'un', op: 'NO', a: level(2) }; }
    let a = level(n + 1);
    for (let op = opAt(); op && LEVELS[n]!.includes(op); op = opAt()) { i++; a = { k: 'bin', op, a, b: level(n + 1) }; }
    return a;
  };
  const unary = (): Expr => {
    const t = toks[i++];
    if (!t) throw new PseudoError('La expresión está incompleta.', line);
    if (t.t === 'op' && t.v === '-') return { k: 'un', op: '-', a: unary() };
    if (t.t === 'op' && t.v === '(') { const e = level(0); if (toks[i++]?.v !== ')') throw new PseudoError('Falta cerrar un paréntesis.', line); return e; }
    if (t.t === 'num') return { k: 'lit', v: Number(t.v) };
    if (t.t === 'str') return { k: 'lit', v: t.v };
    if (t.t === 'id') { const f = fold(t.v); return f === 'verdadero' ? { k: 'lit', v: true } : f === 'falso' ? { k: 'lit', v: false } : { k: 'var', n: t.v }; }
    throw new PseudoError(`No esperaba "${t.v}" aquí.`, line);
  };
  const e = level(0);
  if (i < toks.length) throw new PseudoError(`No esperaba "${toks[i]!.v}". ¿Falta un operador?`, line);
  return e;
}
function splitComma(s: string): string[] {
  const out: string[] = []; let cur = '', q = '', d = 0;
  for (const c of s) {
    if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'") q = c; else if (c === '(') d++; else if (c === ')') d--;
    if (c === ',' && !q && d === 0) { out.push(cur); cur = ''; } else cur += c;
  }
  return [...out, cur];
}

// ------------------------------------------------------------- instrucciones
const NAME = '[\\p{L}_][\\p{L}\\p{N}_]*';
const rx = (s: string) => new RegExp(s, 'iu');
const R = {
  si: rx('^si\\s+(.+?)\\s+entonces$'), mientras: rx('^mientras\\s+(.+?)\\s+hacer$'),
  para: rx(`^para\\s+(${NAME})\\s*(?:<-|=|←)\\s*(.+?)\\s+hasta\\s+(.+?)(?:\\s+con\\s+paso\\s+(.+?))?\\s+hacer$`),
  hasta: rx('^hasta\\s+que\\s+(.+)$'), leer: rx('^leer\\s+(.+)$'), escribir: rx('^(?:escribir|mostrar|imprimir)\\s+(.+)$'),
  asigna: rx(`^(${NAME})\\s*(?:<-|←|=)\\s*(.+)$`), algoritmo: rx('^(?:algoritmo|proceso)\\s+(.+)$'),
};
export function parse(src: string): Program {
  const lines = src.split('\n').map((l, i) => ({ text: l.replace(/\/\/.*$/, '').trim().replace(/;$/, '').trim(), line: i + 1 })).filter((l) => l.text);
  let p = 0, id = 0, name = 'Algoritmo';
  const block = (ends: string[], opened?: { text: string; line: number }): { body: Stmt[]; end: string; endText: string; endLine: number } => {
    const body: Stmt[] = [];
    while (p < lines.length) {
      const { text, line } = lines[p]!;
      const f = fold(text).replace(/\s+/g, '');
      const end = ends.find((e) => (e === 'hastaque' ? f.startsWith('hastaque') : f === e));
      if (end) { p++; return { body, end, endText: text, endLine: line }; }
      if (/^(finsi|finmientras|finpara|sino|hastaque)/.test(f)) throw new PseudoError(`"${text}" aparece sin su instrucción de apertura.`, line);
      p++;
      let m: RegExpMatchArray | null;
      if ((m = text.match(R.algoritmo))) { name = m[1]!; continue; }
      if (/^fin(algoritmo|proceso)$/.test(f) || /^definir/i.test(text)) continue;
      const base = { id: ++id, line, text };
      const here = { text, line };
      if ((m = text.match(R.si))) {
        const c = parseExpr(m[1]!, line); const a = block(['sino', 'finsi'], here);
        body.push({ ...base, k: 'si', c, a: a.body, b: a.end === 'sino' ? block(['finsi'], here).body : [] });
      } else if ((m = text.match(R.mientras))) { const c = parseExpr(m[1]!, line); body.push({ ...base, k: 'mientras', c, body: block(['finmientras'], here).body }); }
      else if ((m = text.match(R.para))) {
        const [from, to, step] = [parseExpr(m[2]!, line), parseExpr(m[3]!, line), parseExpr(m[4] ?? '1', line)];
        body.push({ ...base, k: 'para', n: m[1]!, from, to, step, body: block(['finpara'], here).body });
      } else if (f === 'repetir') { const b = block(['hastaque'], here); body.push({ ...base, k: 'repetir', c: parseExpr(b.endText.match(R.hasta)?.[1] ?? '', b.endLine), body: b.body }); }
      else if ((m = text.match(R.leer))) {
        const names = m[1]!.split(',').map((s) => s.trim());
        const bad = names.find((n) => !new RegExp(`^${NAME}$`, 'u').test(n));
        if (bad !== undefined) throw new PseudoError(`"${bad}" no es un nombre de variable válido.`, line);
        body.push({ ...base, k: 'leer', names });
      } else if ((m = text.match(R.escribir))) body.push({ ...base, k: 'escribir', parts: splitComma(m[1]!).map((s) => parseExpr(s, line)) });
      else if ((m = text.match(R.asigna))) body.push({ ...base, k: 'asigna', n: m[1]!, e: parseExpr(m[2]!, line) });
      else if (/^(si|mientras|para)\b/i.test(text)) throw new PseudoError(`Revisa esta línea: "Si" termina en "Entonces"; "Mientras" y "Para" terminan en "Hacer".`, line);
      else throw new PseudoError(`No reconozco la instrucción "${text}".`, line);
    }
    if (ends.length) throw new PseudoError(`Falta cerrar "${opened!.text}".`, opened!.line);
    return { body, end: '', endText: '', endLine: 0 };
  };
  return { name, body: block([]).body };
}

// ------------------------------------------------------------- ejecución paso a paso
export interface Step { id: number; line: number; vars: Record<string, Value>; out: string[]; note: string }
export interface RunOutcome { steps: Step[]; out: string[]; error: { message: string; line: number } | null }

export function evaluate(e: Expr, vars: Record<string, Value>, line: number): Value {
  switch (e.k) {
    case 'lit': return e.v;
    case 'var': if (!Object.hasOwn(vars, e.n)) throw new PseudoError(`La variable "${e.n}" todavía no tiene valor.`, line); return vars[e.n]!;
    case 'un': { const v = evaluate(e.a, vars, line); return e.op === '-' ? -num(v, line) : !bool(v, line); }
    case 'bin': {
      if (e.op === 'y') return bool(evaluate(e.a, vars, line), line) && bool(evaluate(e.b, vars, line), line);
      if (e.op === 'o') return bool(evaluate(e.a, vars, line), line) || bool(evaluate(e.b, vars, line), line);
      const a = evaluate(e.a, vars, line), b = evaluate(e.b, vars, line);
      switch (e.op) {
        case '=': return a === b;
        case '<>': return a !== b;
        case '+': return typeof a === 'string' || typeof b === 'string' ? show(a) + show(b) : num(a, line) + num(b, line);
        case '<': return cmp(a, b, line) < 0; case '>': return cmp(a, b, line) > 0;
        case '<=': return cmp(a, b, line) <= 0; case '>=': return cmp(a, b, line) >= 0;
      }
      const x = num(a, line), y = num(b, line);
      if ((e.op === '/' || e.op === '%') && y === 0) throw new PseudoError('No se puede dividir entre cero.', line);
      return e.op === '-' ? x - y : e.op === '*' ? x * y : e.op === '/' ? x / y : e.op === '%' ? x % y : x ** y;
    }
  }
}
const num = (v: Value, line: number) => { if (typeof v !== 'number') throw new PseudoError(`Esperaba un número, pero "${show(v)}" no lo es.`, line); return v; };
const bool = (v: Value, line: number) => { if (typeof v !== 'boolean') throw new PseudoError('Esperaba una condición (verdadero o falso).', line); return v; };
const cmp = (a: Value, b: Value, line: number) => { if (typeof a !== typeof b) throw new PseudoError('Solo se pueden comparar valores del mismo tipo.', line); return a < b ? -1 : a > b ? 1 : 0; };
export const show = (v: Value) => (v === true ? 'Verdadero' : v === false ? 'Falso' : String(v));
const literal = (s: string): Value => (s.trim() !== '' && !Number.isNaN(Number(s)) ? Number(s) : /^verdadero$/i.test(s) ? true : /^falso$/i.test(s) ? false : s);

export function run(prog: Program, inputs: string[], maxSteps = 2000): RunOutcome {
  const vars: Record<string, Value> = {}, out: string[] = [], steps: Step[] = [];
  let nextIn = 0;
  const mark = (s: Stmt, note: string) => {
    if (steps.length >= maxSteps) throw new PseudoError('Demasiados pasos: parece un ciclo que nunca termina.', s.line);
    steps.push({ id: s.id, line: s.line, vars: { ...vars }, out: [...out], note });
  };
  const exec = (list: Stmt[]): void => {
    for (const s of list) switch (s.k) {
      case 'asigna': vars[s.n] = evaluate(s.e, vars, s.line); mark(s, `${s.n} ahora vale ${show(vars[s.n]!)}`); break;
      case 'leer':
        for (const n of s.names) {
          if (nextIn >= inputs.length) throw new PseudoError(`Falta un dato de entrada para "${n}".`, s.line);
          vars[n] = literal(inputs[nextIn++]!); mark(s, `Se leyó ${show(vars[n]!)} y se guardó en ${n}`);
        } break;
      case 'escribir': out.push(s.parts.map((e) => show(evaluate(e, vars, s.line))).join('')); mark(s, 'Se mostró un mensaje'); break;
      case 'si': { const v = bool(evaluate(s.c, vars, s.line), s.line); mark(s, v ? 'La condición es verdadera' : 'La condición es falsa'); exec(v ? s.a : s.b); break; }
      case 'mientras': for (;;) { const v = bool(evaluate(s.c, vars, s.line), s.line); mark(s, v ? 'Verdadera: se repite' : 'Falsa: el ciclo termina'); if (!v) break; exec(s.body); } break;
      case 'repetir': for (;;) { exec(s.body); const v = bool(evaluate(s.c, vars, s.line), s.line); mark(s, v ? 'Se cumple: el ciclo termina' : 'No se cumple: se repite'); if (v) break; } break;
      case 'para': {
        const step = num(evaluate(s.step, vars, s.line), s.line);
        if (step === 0) throw new PseudoError('El paso de un ciclo Para no puede ser cero.', s.line);
        for (let i = num(evaluate(s.from, vars, s.line), s.line); ; i += step) {
          const to = num(evaluate(s.to, vars, s.line), s.line);
          vars[s.n] = i; const go = step > 0 ? i <= to : i >= to;
          mark(s, go ? `${s.n} = ${i}: se repite` : `${s.n} = ${i}: el ciclo termina`);
          if (!go) break; exec(s.body);
        } break;
      }
    }
  };
  try { exec(prog.body); return { steps, out, error: null }; }
  catch (e) { if (e instanceof PseudoError) return { steps, out, error: { message: e.message, line: e.line } }; throw e; }
}

// ------------------------------------------------------------- traducción a JavaScript
const PREC: Record<string, number> = { o: 1, y: 2, '=': 3, '<>': 3, '<': 3, '>': 3, '<=': 3, '>=': 3, '+': 4, '-': 4, '*': 5, '/': 5, '%': 5, '^': 6 };
const JSOP: Record<string, string> = { o: '||', y: '&&', '=': '===', '<>': '!==', '^': '**' };
function ex(e: Expr, parent = 0): string {
  if (e.k === 'lit') return JSON.stringify(e.v);
  if (e.k === 'var') return e.n;
  if (e.k === 'un') return e.op === '-' ? `-${ex(e.a, 9)}` : `!${ex(e.a, 9)}`;
  const p = PREC[e.op]!;
  const s = `${ex(e.a, e.op === '^' ? p + 1 : p)} ${JSOP[e.op] ?? e.op} ${ex(e.b, p + 1)}`;
  return p < parent ? `(${s})` : s;
}
export function toJs(prog: Program): string {
  const declared = new Set<string>();
  // Las variables que nacen dentro de un bloque se declaran arriba para que sigan existiendo después.
  const inner = new Set<string>(), top = new Set<string>();
  const scan = (l: Stmt[], d: number) => l.forEach((s) => {
    const names = s.k === 'asigna' || s.k === 'para' ? [s.n] : s.k === 'leer' ? s.names : [];
    names.forEach((n) => (d === 0 && s.k !== 'para' ? !inner.has(n) && top.add(n) : !top.has(n) && inner.add(n)));
    if (s.k === 'si') { scan(s.a, d + 1); scan(s.b, d + 1); } else if ('body' in s) scan(s.body, d + 1);
  });
  scan(prog.body, 0);
  const lines: string[] = [];
  inner.forEach((n) => { lines.push(`let ${n};`); declared.add(n); });
  const set = (n: string) => (declared.has(n) ? n : (declared.add(n), `let ${n}`));
  const gen = (l: Stmt[], ind: string) => l.forEach((s) => {
    const w = (t: string) => lines.push(ind + t);
    switch (s.k) {
      case 'asigna': w(`${set(s.n)} = ${ex(s.e)};`); break;
      case 'leer': s.names.forEach((n) => w(`${set(n)} = leer();`)); break;
      case 'escribir': w(`console.log(${s.parts.length === 1 ? ex(s.parts[0]!) : '`' + s.parts.map((p) => (p.k === 'lit' ? String(p.v) : '${' + ex(p) + '}')).join('') + '`'});`); break;
      case 'si': w(`if (${ex(s.c)}) {`); gen(s.a, ind + '  '); if (s.b.length) { w('} else {'); gen(s.b, ind + '  '); } w('}'); break;
      case 'mientras': w(`while (${ex(s.c)}) {`); gen(s.body, ind + '  '); w('}'); break;
      case 'repetir': w('do {'); gen(s.body, ind + '  '); w(`} while (!(${ex(s.c)}));`); break;
      case 'para': { const neg = s.step.k === 'un'; w(`for (${s.n} = ${ex(s.from)}; ${s.n} ${neg ? '>=' : '<='} ${ex(s.to)}; ${s.n} += ${ex(s.step)}) {`); gen(s.body, ind + '  '); w('}'); }
    }
  });
  gen(prog.body, '');
  return lines.join('\n');
}

// ------------------------------------------------------------- diagrama
export interface Node { id: number; x: number; y: number; w: number; h: number; shape: 'term' | 'proc' | 'io' | 'cond'; text: string }
export interface Edge { pts: [number, number][]; label?: string; at?: [number, number] }
export interface Chart { nodes: Node[]; edges: Edge[]; width: number; height: number }
const W = 190, H = 46, GAP = 34;

export function layout(prog: Program): Chart {
  const nodes: Node[] = [], edges: Edge[] = [];
  interface Size { l: number; r: number }
  const size = (list: Stmt[]): Size => list.reduce<Size>((m, s) => {
    let z: Size = { l: W / 2, r: W / 2 };
    if (s.k === 'si') { const a = size(s.a), b = size(s.b); const ca = Math.max(W / 2 + 20, a.r + 20), cb = Math.max(W / 2 + 20, b.l + 20); z = { l: ca + a.l, r: cb + b.r }; }
    else if ('body' in s) { const b = size(s.body); z = { l: b.l + 34, r: b.r + 34 }; }
    return { l: Math.max(m.l, z.l), r: Math.max(m.r, z.r) };
  }, { l: W / 2, r: W / 2 });
  const put = (id: number, cx: number, y: number, shape: Node['shape'], text: string, h = H) => nodes.push({ id, x: cx - W / 2, y, w: W, h, shape, text });
  /** Dibuja la lista desde (cx, y) y devuelve la y donde termina. */
  const draw = (list: Stmt[], cx: number, y0: number): number => {
    let y = y0;
    const link = (to: number) => edges.push({ pts: [[cx, y], [cx, to]] });
    for (const s of list) {
      const top = y + GAP;
      if (s.k === 'asigna' || s.k === 'leer' || s.k === 'escribir') { link(top); put(s.id, cx, top, s.k === 'asigna' ? 'proc' : 'io', s.text); y = top + H; }
      else if (s.k === 'si') {
        const h = 64; link(top); put(s.id, cx, top, 'cond', s.text.replace(/^si\s+|\s+entonces$/gi, ''), h);
        const a = size(s.a), b = size(s.b), xa = cx - Math.max(W / 2 + 20, a.r + 20), xb = cx + Math.max(W / 2 + 20, b.l + 20), mid = top + h / 2, start = top + h;
        edges.push({ pts: [[cx - W / 2, mid], [xa, mid], [xa, start]], label: 'Sí', at: [cx - W / 2 - 12, mid - 8] });
        edges.push({ pts: [[cx + W / 2, mid], [xb, mid], [xb, start]], label: 'No', at: [cx + W / 2 + 12, mid - 8] });
        const ya = draw(s.a, xa, start), yb = draw(s.b, xb, start), end = Math.max(ya, yb) + 20;
        edges.push({ pts: [[xa, ya], [xa, end], [cx, end]] }, { pts: [[xb, yb], [xb, end], [cx, end]] }); y = end;
      } else if (s.k === 'repetir') {
        const b = size(s.body); link(top); const yb = draw(s.body, cx, top), c = yb + GAP, left = cx - b.l - 26;
        edges.push({ pts: [[cx, yb], [cx, c]] }); put(s.id, cx, c, 'cond', s.text === 'Repetir' ? exText(s.c) : exText(s.c), 64);
        edges.push({ pts: [[cx - W / 2, c + 32], [left, c + 32], [left, top], [cx, top]], label: 'No', at: [cx - W / 2 - 12, c + 24] }); y = c + 64;
        edges.push({ pts: [[cx, y], [cx, y + 12]], label: 'Sí', at: [cx + 14, y + 12] }); y += 12;
      } else {
        const b = size(s.body), h = 64; link(top); put(s.id, cx, top, 'cond', s.text.replace(/^mientras\s+|\s+hacer$/gi, ''), h);
        edges.push({ pts: [[cx, top + h], [cx, top + h + 8]], label: 'Sí', at: [cx + 14, top + h + 14] });
        const yb = draw(s.body, cx, top + h + 8), left = cx - b.l - 26, right = cx + b.r + 26;
        edges.push({ pts: [[cx, yb], [cx, yb + 14], [left, yb + 14], [left, top + h / 2], [cx - W / 2, top + h / 2]] });
        y = yb + 32; edges.push({ pts: [[cx + W / 2, top + h / 2], [right, top + h / 2], [right, y], [cx, y]], label: 'No', at: [cx + W / 2 + 12, top + h / 2 - 8] });
      }
    }
    return y;
  };
  const z = size(prog.body), cx = z.l + 20;
  put(-1, cx, 10, 'term', 'Inicio', 38);
  const y = draw(prog.body, cx, 48);
  edges.push({ pts: [[cx, y], [cx, y + GAP]] }); put(-2, cx, y + GAP, 'term', 'Fin', 38);
  return { nodes, edges, width: z.l + z.r + 40, height: y + GAP + 48 };
}
const exText = (e: Expr): string => ex(e).replaceAll('===', '=').replaceAll('!==', '≠').replaceAll('&&', 'Y').replaceAll('||', 'O');
