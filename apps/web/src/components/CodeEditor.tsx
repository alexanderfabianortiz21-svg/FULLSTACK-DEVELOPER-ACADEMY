import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { PostgreSQL, sql } from '@codemirror/lang-sql';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';
import CodeMirror, { EditorView, keymap, Prec } from '@uiw/react-codemirror';
import { useMemo, useRef } from 'react';

const LANG: Record<string, () => ReturnType<typeof javascript>> = { JS: () => javascript(), TS: () => javascript({ typescript: true }), HTML: () => html(), SQL: () => sql({ dialect: PostgreSQL }), PY: () => python(), CSS: () => css(), JSON: () => javascript() };
const look = EditorView.theme({
  '&': { backgroundColor: 'var(--bg)', color: 'var(--ink)' }, '.cm-content': { caretColor: 'var(--tiza)', padding: '12px 0' }, '.cm-cursor': { borderLeftColor: 'var(--tiza)', borderLeftWidth: '2px' },
  '.cm-gutters': { backgroundColor: 'var(--bg)', color: 'var(--mute)', border: 'none' }, '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'color-mix(in srgb, var(--raise) 60%, transparent)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: 'color-mix(in srgb, var(--info) 30%, transparent) !important' },
  '.cm-tooltip': { backgroundColor: 'var(--panel)', border: '1px solid var(--line)' }, '&.cm-focused': { outline: '2px solid var(--tiza)', outlineOffset: '-2px' },
});
const colors = syntaxHighlighting(HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.tagName], color: 'var(--tiza)' }, { tag: [t.string, t.special(t.string)], color: 'var(--ok)' }, { tag: [t.number, t.bool, t.null], color: 'var(--bad)' },
  { tag: [t.comment], color: 'var(--mute)', fontStyle: 'italic' }, { tag: [t.function(t.variableName), t.propertyName, t.attributeName, t.typeName, t.className], color: 'var(--info)' },
]));

export default function CodeEditor({ value, onChange, lang, label, onRun, height = '320px' }: { value: string; onChange: (v: string) => void; lang: string; label: string; onRun?: () => void; height?: string }) {
  const run = useRef(onRun); run.current = onRun;
  // Tab inserta sangría; Escape y luego Tab permite salir del editor con el teclado.
  const ext = useMemo(() => [LANG[lang]!(), look, colors, EditorView.lineWrapping, EditorView.contentAttributes.of({ 'aria-label': label }), Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => { run.current?.(); return true; } }]))], [lang, label]);
  return <div className="overflow-hidden rounded-lg border"><CodeMirror value={value} onChange={onChange} extensions={ext} theme="none" height={height} indentWithTab /></div>;
}
