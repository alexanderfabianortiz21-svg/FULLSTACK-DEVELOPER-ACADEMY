import { expect, test } from 'vitest';
import { parse, run, toJs, layout, PseudoError } from '../src/index.ts';

const factorial = `Algoritmo Factorial
Leer n
f <- 1
Para i <- 1 Hasta n Hacer
  f <- f * i
FinPara
Escribir "Resultado: ", f
FinAlgoritmo`;

test('ejecuta un ciclo Para', () => {
  const r = run(parse(factorial), ['5']);
  expect(r.error).toBeNull(); expect(r.out).toEqual(['Resultado: 120']);
});
test('condicional, precedencia y operadores lógicos', () => {
  const p = parse('Leer n\nSi n MOD 2 = 0 Y NO n = 4 Entonces\nEscribir "a"\nSino\nEscribir "b"\nFinSi');
  expect(run(p, ['6']).out).toEqual(['a']); expect(run(p, ['4']).out).toEqual(['b']);
  expect(run(parse('Escribir 2 + 3 * 4 - (1 + 1)'), []).out).toEqual(['12']);
});
test('Mientras y Repetir', () => {
  expect(run(parse('n <- 3\nMientras n > 0 Hacer\nEscribir n\nn <- n - 1\nFinMientras'), []).out).toEqual(['3', '2', '1']);
  expect(run(parse('n <- 0\nRepetir\nn <- n + 1\nHasta Que n >= 3\nEscribir n'), []).out).toEqual(['3']);
});
test('errores claros con su línea', () => {
  expect(() => parse('a <- 1\nSi a = 1 Entonces\nEscribir a')).toThrow(PseudoError);
  expect(run(parse('Escribir x'), []).error).toEqual({ message: 'La variable "x" todavía no tiene valor.', line: 1 });
  expect(run(parse('Mientras Verdadero Hacer\na <- 1\nFinMientras'), []).error?.message).toMatch(/nunca termina/);
});
test('traduce a JavaScript equivalente', () => {
  const js = toJs(parse(factorial));
  const out: string[] = [];
  new Function('leer', 'console', js)(() => 5, { log: (s: string) => out.push(s) });
  expect(out).toEqual(['Resultado: 120']);
});
test('el diagrama incluye un nodo por instrucción', () => {
  expect(layout(parse(factorial)).nodes).toHaveLength(5 + 2);
});
