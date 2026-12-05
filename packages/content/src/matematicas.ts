import { exercises } from './short.ts';

// Etapas 21 y 22: matemáticas para la computación (en Python) y lenguaje C.
// Los ejercicios de C simulan en JavaScript la memoria, los punteros y los bits;
// el C real se compila con gcc en las lecciones guiadas.

// ───────────────────────── Lógica y conjuntos
const { x: L, list: l } = exercises('logica', 'logica-y-conjuntos', 'Matemáticas', ['Python', 'Booleanos'], 'PY');
L('Implicación lógica', 'Lógica proposicional', 'p!', 'Calcular el condicional «si p entonces q»', '`implica(p, q)` devuelve el valor de verdad de p → q: solo es falso cuando p es verdadero y q es falso.',
  `def implica(p, q):
    return (not p) or q`,
  [['implica(True, True)', true], ['implica(True, False)', false], ['implica(False, True)', true], ['implica(False, False)', true]],
  ['p → q equivale a (no p) o q.', 'Una promesa solo se rompe si se cumple la condición y no el resultado.'], 'La implicación es la base de las especificaciones: «si el usuario es menor, entonces no puede comprar».');
L('Tabla de verdad', 'Tablas de verdad', 'b!', 'Evaluar una fórmula en todas las combinaciones', '`tabla(f)` recibe una función de dos booleanos y devuelve la lista de sus resultados para (p, q) = (False, False), (False, True), (True, False) y (True, True), en ese orden.',
  `def tabla(f):
    return [f(p, q) for p in (False, True) for q in (False, True)]`,
  [['tabla(lambda p, q: p and q)', [false, false, false, true]], ['tabla(lambda p, q: p or q)', [false, true, true, true]], ['tabla(lambda p, q: p != q)', [false, true, true, false]], ['tabla(lambda p, q: (not (p and q)) == ((not p) or (not q)))', [true, true, true, true]]],
  ['Dos for en una comprensión recorren todas las combinaciones.', 'El for de fuera cambia más despacio.'], 'Si una fórmula da True en todas las filas es una tautología: así se comprueban las leyes de De Morgan.');
L('Operaciones con conjuntos', 'Conjuntos', 'b', 'Unir, intersecar y restar conjuntos', '`operaciones(a, b)` recibe dos listas y devuelve un diccionario con las claves "union", "interseccion", "diferencia" (a menos b) y "simetrica", cada una como lista ordenada.',
  `def operaciones(a, b):
    a, b = set(a), set(b)
    return {"union": sorted(a | b), "interseccion": sorted(a & b), "diferencia": sorted(a - b), "simetrica": sorted(a ^ b)}`,
  [['operaciones([1, 2, 3], [2, 3, 4])', { union: [1, 2, 3, 4], interseccion: [2, 3], diferencia: [1], simetrica: [1, 4] }], ['operaciones([], [1])', { union: [1], interseccion: [], diferencia: [], simetrica: [1] }], ['operaciones([1, 1], [1])', { union: [1], interseccion: [1], diferencia: [], simetrica: [] }]],
  ['Convierte las listas en set.', 'Los operadores son |, &, - y ^.'], 'Las consultas SQL con UNION, INTERSECT y EXCEPT son exactamente estas operaciones.');
L('Conjunto potencia', 'Inducción', 'i', 'Generar todos los subconjuntos', '`subconjuntos(xs)` devuelve todos los subconjuntos de la lista como listas: empieza por los que no contienen el primer elemento y después los que sí, conservando el orden original de los elementos.',
  `def subconjuntos(xs):
    if not xs:
        return [[]]
    resto = subconjuntos(xs[1:])
    return resto + [[xs[0]] + s for s in resto]`,
  [['subconjuntos([1, 2])', [[], [2], [1], [1, 2]]], ['subconjuntos([])', [[]]], ['len(subconjuntos([1, 2, 3, 4, 5]))', 32]],
  ['Caso base: el vacío tiene un solo subconjunto, el vacío.', 'Los subconjuntos con el primero son los del resto con el primero añadido.'], 'Hay 2ⁿ subconjuntos: la misma idea demuestra por inducción que el conjunto potencia de n elementos tiene 2ⁿ elementos.');

// ───────────────────────── Matemática discreta
const { x: D, list: d } = exercises('discreta', 'matematica-discreta', 'Matemáticas', ['Python', 'Recursión'], 'PY');
D('Máximo común divisor', 'Divisibilidad', 'b!', 'Aplicar el algoritmo de Euclides', '`mcd(a, b)` devuelve el máximo común divisor de dos enteros no negativos (no ambos cero) con el algoritmo de Euclides, sin usar math.gcd.',
  `def mcd(a, b):
    while b:
        a, b = b, a % b
    return a`,
  [['mcd(48, 18)', 6], ['mcd(17, 5)', 1], ['mcd(0, 9)', 9], ['mcd(1071, 462)', 21]],
  ['mcd(a, b) = mcd(b, a % b).', 'Termina cuando b es 0.'], 'Euclides lo describió hace 2300 años y sigue en el corazón de la criptografía RSA.', undefined,
  [{ src: 'gcd', not: true, msg: 'Sin math.gcd' }]);
D('Combinaciones', 'Combinatoria', 'b', 'Contar selecciones sin orden', '`combinaciones(n, k)` devuelve de cuántas formas se eligen k elementos de n sin importar el orden. Si k > n devuelve 0. No uses math.comb.',
  `def combinaciones(n, k):
    if k < 0 or k > n:
        return 0
    k = min(k, n - k)
    r = 1
    for i in range(1, k + 1):
        r = r * (n - k + i) // i
    return r`,
  [['combinaciones(5, 2)', 10], ['combinaciones(10, 0)', 1], ['combinaciones(3, 5)', 0], ['combinaciones(52, 5)', 2598960]],
  ['C(n, k) = n! / (k! (n - k)!).', 'Multiplica y divide en cada paso para no crear números enormes.'], 'Hay 2 598 960 manos de póquer posibles: la combinatoria dice cuántos casos tiene que considerar un algoritmo.', undefined,
  [{ src: 'comb\\(', not: true, msg: 'Sin math.comb' }]);
D('Exponenciación modular', 'Aritmética modular', 'i!', 'Calcular potencias enormes módulo m', '`potencia_mod(base, exp, m)` devuelve base^exp mod m con exponenciación rápida (elevando al cuadrado). No uses pow ni **.',
  `def potencia_mod(base, exp, m):
    resultado = 1
    base %= m
    while exp > 0:
        if exp % 2 == 1:
            resultado = resultado * base % m
        base = base * base % m
        exp //= 2
    return resultado % m`,
  [['potencia_mod(2, 10, 1000)', 24], ['potencia_mod(3, 0, 7)', 1], ['potencia_mod(7, 128, 13)', 3], ['potencia_mod(5, 1000000007, 1000000007)', 5]],
  ['Si el exponente es par, a^e = (a²)^(e/2).', 'Reduce módulo m en cada multiplicación.'], 'Con O(log exp) multiplicaciones se calculan las potencias de miles de bits que usan RSA y Diffie-Hellman.', undefined,
  [{ src: '\\bpow\\(|\\*\\*', not: true, msg: 'Sin pow ni **' }]);
D('Criba de Eratóstenes', 'Números primos', 'i', 'Encontrar todos los primos hasta n', '`primos(n)` devuelve la lista de primos menores o iguales que n usando la criba de Eratóstenes.',
  `def primos(n):
    if n < 2:
        return []
    es = [True] * (n + 1)
    es[0] = es[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if es[i]:
            for j in range(i * i, n + 1, i):
                es[j] = False
    return [i for i, p in enumerate(es) if p]`,
  [['primos(10)', [2, 3, 5, 7]], ['primos(1)', []], ['primos(2)', [2]], ['len(primos(10000))', 1229]],
  ['Marca los múltiplos de cada primo a partir de su cuadrado.', 'Basta con recorrer hasta la raíz de n.'], 'La criba es O(n log log n): casi lineal. Los primos sostienen la criptografía de clave pública.');
D('Torres de Hanói', 'Recurrencias', 'i', 'Resolver con una recurrencia', '`hanoi(n, origen, destino, auxiliar)` devuelve la lista de movimientos `[origen, destino]` que pasan n discos de origen a destino.',
  `def hanoi(n, origen, destino, auxiliar):
    if n == 0:
        return []
    return hanoi(n - 1, origen, auxiliar, destino) + [[origen, destino]] + hanoi(n - 1, auxiliar, destino, origen)`,
  [['hanoi(1, "A", "C", "B")', [['A', 'C']]], ['hanoi(2, "A", "C", "B")', [['A', 'B'], ['A', 'C'], ['B', 'C']]], ['len(hanoi(10, "A", "C", "B"))', 1023], ['hanoi(0, "A", "C", "B")', []]],
  ['Mueve n-1 al auxiliar, el grande al destino y n-1 encima.', 'El número de movimientos cumple T(n) = 2T(n-1) + 1.'], 'La recurrencia T(n) = 2T(n−1) + 1 se resuelve en 2ⁿ − 1: un ejemplo de cómo las recurrencias predicen el coste de un algoritmo.');

// ───────────────────────── Probabilidad y estadística
const { x: P, list: p } = exercises('estadistica', 'probabilidad-y-estadistica', 'Matemáticas', ['Python', 'Listas'], 'PY');
P('Media, mediana y moda', 'Media y varianza', 'b!', 'Resumir un conjunto de datos', '`resumen(datos)` devuelve `{"media", "mediana", "moda"}`. La media se redondea a 2 decimales; con cantidad par la mediana es la media de los dos centrales; si hay empate de moda, la menor.',
  `def resumen(datos):
    s = sorted(datos)
    n = len(s)
    mediana = s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2
    cuenta = {}
    for x in s:
        cuenta[x] = cuenta.get(x, 0) + 1
    moda = min(cuenta, key=lambda x: (-cuenta[x], x))
    return {"media": round(sum(s) / n, 2), "mediana": mediana, "moda": moda}`,
  [['resumen([3, 1, 2, 3])', { media: 2.25, mediana: 2.5, moda: 3 }], ['resumen([5])', { media: 5, mediana: 5, moda: 5 }], ['resumen([1, 2, 2, 1, 9])', { media: 3, mediana: 2, moda: 1 }]],
  ['Ordena primero para la mediana.', 'Cuenta apariciones con un diccionario para la moda.'], 'La mediana resiste valores extremos: un sueldo millonario mueve la media pero apenas la mediana.');
P('Desviación estándar', 'Distribuciones', 'b', 'Medir la dispersión', '`desviacion(datos)` devuelve la desviación estándar poblacional redondeada a 2 decimales: la raíz de la media de los cuadrados de las distancias a la media.',
  `def desviacion(datos):
    m = sum(datos) / len(datos)
    return round((sum((x - m) ** 2 for x in datos) / len(datos)) ** 0.5, 2)`,
  [['desviacion([2, 4, 4, 4, 5, 5, 7, 9])', 2], ['desviacion([1, 1, 1])', 0], ['desviacion([1, 2, 3, 4])', 1.12]],
  ['Calcula primero la media.', 'Eleva a 0.5 para la raíz.'], 'En una distribución normal, el 95 % de los datos está a menos de dos desviaciones de la media: así se detectan valores anómalos.');
P('Probabilidad con dos dados', 'Probabilidad', 'i!', 'Contar casos favorables y posibles', '`prob_suma(s)` devuelve como texto la fracción irreducible de que la suma de dos dados de 6 caras sea s (por ejemplo "1/6"). Si es imposible devuelve "0". Usa fractions.Fraction.',
  `from fractions import Fraction

def prob_suma(s):
    favorables = sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == s)
    return str(Fraction(favorables, 36))`,
  [['prob_suma(7)', '1/6'], ['prob_suma(2)', '1/36'], ['prob_suma(13)', '0'], ['prob_suma(10)', '1/12']],
  ['Hay 36 resultados igual de probables.', 'Fraction simplifica sola.'], 'Contar casos favorables entre posibles es la definición clásica de probabilidad; Fraction evita los errores de la coma flotante.',
  'from fractions import Fraction\n\ndef prob_suma(s):\n    # Escribe tu código aquí\n    pass');
P('Teorema de Bayes', 'Teorema de Bayes', 'v', 'Actualizar una creencia con evidencia', '`bayes(prevalencia, sensibilidad, falsos_positivos)` devuelve la probabilidad de tener una condición si el test da positivo, redondeada a 4 decimales: P(C|+) = sens · prev / (sens · prev + fp · (1 − prev)).',
  `def bayes(prevalencia, sensibilidad, falsos_positivos):
    positivo = sensibilidad * prevalencia + falsos_positivos * (1 - prevalencia)
    return round(sensibilidad * prevalencia / positivo, 4)`,
  [['bayes(0.01, 0.99, 0.05)', 0.1667], ['bayes(0.5, 1, 0)', 1], ['bayes(0.001, 0.9, 0.01)', 0.0826]],
  ['Calcula primero la probabilidad total de dar positivo.', 'Divide los verdaderos positivos entre todos los positivos.'], 'Con una condición rara, incluso un test muy bueno da muchos falsos positivos. Los filtros de spam y muchos modelos de IA razonan así.');

// ───────────────────────── Álgebra lineal para IA
const { x: A, list: a } = exercises('algebra', 'algebra-lineal-para-ia', 'Matemáticas', ['Python', 'Listas'], 'PY');
A('Producto punto', 'Producto punto', 'p!', 'Multiplicar vectores', '`punto(u, v)` devuelve la suma de los productos de las componentes. Si las longitudes son distintas lanza ValueError.',
  `def punto(u, v):
    if len(u) != len(v):
        raise ValueError("Dimensiones distintas")
    return sum(a * b for a, b in zip(u, v))`,
  [['punto([1, 2, 3], [4, 5, 6])', 32], ['punto([], [])', 0], ['punto([1, 0], [0, 1])', 0], ['punto([1], [1, 2])', Error]],
  ['zip recorre dos listas a la vez.', 'Comprueba las longitudes primero.'], 'Una neurona artificial calcula un producto punto entre sus pesos y sus entradas.');
A('Similitud coseno', 'Similitud coseno', 'i!', 'Comparar significados como vectores', '`coseno(u, v)` devuelve el coseno del ángulo entre dos vectores no nulos, redondeado a 4 decimales: punto(u, v) / (|u| · |v|).',
  `def coseno(u, v):
    p = sum(a * b for a, b in zip(u, v))
    nu = sum(a * a for a in u) ** 0.5
    nv = sum(b * b for b in v) ** 0.5
    return round(p / (nu * nv), 4)`,
  [['coseno([1, 0], [0, 1])', 0], ['coseno([1, 2], [2, 4])', 1], ['coseno([1, 0], [-1, 0])', -1], ['coseno([1, 1], [1, 0])', 0.7071]],
  ['La norma |u| es la raíz del producto punto de u consigo mismo.', '1 = misma dirección, 0 = perpendiculares, −1 = opuestos.'], 'Los embeddings convierten textos en vectores; la búsqueda semántica y RAG buscan los vectores con mayor similitud coseno.');
A('Multiplicar matrices', 'Multiplicación de matrices', 'i', 'Componer transformaciones', '`multiplicar(A, B)` devuelve el producto de dos matrices (listas de filas). Si las columnas de A no coinciden con las filas de B lanza ValueError.',
  `def multiplicar(A, B):
    if not A or len(A[0]) != len(B):
        raise ValueError("Dimensiones incompatibles")
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]`,
  [['multiplicar([[1, 2], [3, 4]], [[5, 6], [7, 8]])', [[19, 22], [43, 50]]], ['multiplicar([[1, 0], [0, 1]], [[9, 8], [7, 6]])', [[9, 8], [7, 6]]], ['multiplicar([[1, 2, 3]], [[1], [2], [3]])', [[14]]], ['multiplicar([[1, 2]], [[1, 2]])', Error]],
  ['El elemento (i, j) es el producto punto de la fila i de A y la columna j de B.', 'El resultado tiene las filas de A y las columnas de B.'], 'Las GPU existen para multiplicar matrices enormes: es casi todo el cálculo de una red neuronal.');
A('Rotar un punto', 'Transformaciones', 'b', 'Aplicar una matriz de transformación', '`rotar(punto, grados)` gira el punto (x, y) alrededor del origen en sentido antihorario y devuelve [x, y] redondeados a 4 decimales. Usa la matriz [[cos, −sen], [sen, cos]].',
  `import math

def rotar(punto, grados):
    t = math.radians(grados)
    x, y = punto
    return [round(x * math.cos(t) - y * math.sin(t), 4) + 0.0, round(x * math.sin(t) + y * math.cos(t), 4) + 0.0]`,
  [['rotar([1, 0], 90)', [0, 1]], ['rotar([1, 0], 180)', [-1, 0]], ['rotar([2, 3], 0)', [2, 3]], ['rotar([1, 1], 45)', [0, 1.4142]]],
  ['math.radians convierte grados a radianes.', 'Multiplica la matriz por el vector (x, y).'], 'Videojuegos, gráficos 3D y robots giran, escalan y mueven todo con matrices.',
  'import math\n\ndef rotar(punto, grados):\n    # Escribe tu código aquí\n    pass');

// ───────────────────────── Fundamentos de C (simulados en JavaScript)
const { x: C, list: c } = exercises('c', 'fundamentos-de-c', 'Lenguaje C', ['Arreglos', 'Números binarios']);
C('Longitud de una cadena de C', 'Cadenas terminadas en nulo', 'p!', 'Imitar strlen', 'En C una cadena es un arreglo de bytes que termina en 0. `longitud(bytes)` devuelve cuántos bytes hay antes del primer 0. Si no hay ningún 0, lanza un error: en C se leería memoria ajena.',
  'function longitud(bytes) { for (let i = 0; i < bytes.length; i++) if (bytes[i] === 0) return i; throw new Error("Cadena sin terminador"); }',
  [['longitud([72,111,108,97,0])', 4], ['longitud([0])', 0], ['longitud([65,0,66,0])', 1], ['longitud([65,66])', Error]],
  ['Recorre hasta encontrar el byte 0.', 'Llegar al final sin encontrarlo es un error grave.'], 'strlen no sabe dónde acaba el arreglo: confía en el terminador. Olvidarlo es el origen de muchísimos fallos de seguridad.');
C('Copia segura', 'Cadenas terminadas en nulo', 'i!', 'Copiar sin desbordar el destino', '`copiar(origen, tam)` devuelve un arreglo de exactamente `tam` bytes con la cadena de origen (hasta su 0) copiada, truncada si no cabe, siempre terminada en 0 y con el resto relleno de 0. `tam` es al menos 1.',
  'function copiar(origen, tam) { const d = new Array(tam).fill(0); for (let i = 0; i < tam - 1 && origen[i] !== 0 && i < origen.length; i++) d[i] = origen[i]; return d; }',
  [['copiar([72,111,108,97,0],8)', [72, 111, 108, 97, 0, 0, 0, 0]], ['copiar([72,111,108,97,0],3)', [72, 111, 0]], ['copiar([0],1)', [0]], ['copiar([65,66,0],1)', [0]]],
  ['Deja siempre sitio para el 0 final.', 'Detente al llegar al 0 del origen.'], 'strcpy no comprueba el tamaño del destino y fue la puerta de miles de ataques de desbordamiento de búfer. Se usa snprintf o strlcpy.');
C('Suma de 8 bits sin signo', 'Desbordamientos', 'b', 'Ver cómo da la vuelta un entero', '`suma8(a, b)` imita la suma de dos `uint8_t` en C: el resultado da la vuelta al pasar de 255.',
  'function suma8(a, b) { return (a + b) % 256; }',
  [['suma8(200,100)', 44], ['suma8(255,1)', 0], ['suma8(10,20)', 30]],
  ['Un uint8_t solo guarda de 0 a 255.', 'El resto de dividir entre 256 da la vuelta.'], 'En C el desbordamiento de enteros sin signo da la vuelta en silencio, y el de enteros con signo es comportamiento indefinido: hay que comprobarlo antes.');
C('Tamaño de los tipos', 'Tipos y tamaños', 'b', 'Conocer cuánta memoria ocupa cada tipo', '`tamano(tipo)` devuelve los bytes de cada tipo en una plataforma típica de 64 bits: char 1, short 2, int 4, long long 8, float 4, double 8, puntero 8, int32_t 4, uint8_t 1. Con otro tipo lanza un error.',
  'function tamano(t) { const T = { char: 1, short: 2, int: 4, "long long": 8, float: 4, double: 8, puntero: 8, int32_t: 4, uint8_t: 1 }; if (!(t in T)) throw new Error("Tipo desconocido"); return T[t]; }',
  [['tamano("int")', 4], ['tamano("puntero")', 8], ['tamano("uint8_t")', 1], ['tamano("long long")', 8], ['tamano("bool?")', Error]],
  ['Un objeto sirve de tabla.', 'in comprueba si existe la clave.'], 'El tamaño de int depende de la plataforma; por eso el software crítico usa tipos de tamaño exacto como int32_t.');

// ───────────────────────── Punteros y memoria
const { x: M, list: m } = exercises('punteros', 'punteros-y-memoria', 'Lenguaje C', ['Lenguaje C', 'Objetos']);
M('Aritmética de punteros', 'Aritmética de punteros', 'b!', 'Calcular direcciones de elementos', '`direccion(base, indice, tamano)` devuelve en texto hexadecimal con prefijo 0x la dirección de `arreglo[indice]` si el arreglo empieza en `base` y cada elemento ocupa `tamano` bytes.',
  'function direccion(base, i, t) { return "0x" + (base + i * t).toString(16); }',
  [['direccion(0x1000,3,4)', '0x100c'], ['direccion(0x1000,0,8)', '0x1000'], ['direccion(256,2,1)', '0x102']],
  ['p + i avanza i elementos, no i bytes.', 'toString(16) da hexadecimal.'], 'Por eso arreglo[i] es lo mismo que *(arreglo + i): el compilador multiplica por el tamaño del tipo.');
M('Seguir punteros', 'Punteros', 'i', 'Desreferenciar varios niveles', 'La memoria se representa como un objeto `{ direccion: valor }`. `seguir(memoria, p, niveles)` desreferencia `niveles` veces a partir de p (como `**p` con 2) y devuelve el valor final. Si una dirección no existe, lanza un error (segmentation fault).',
  'function seguir(mem, p, niveles) { let v = p; for (let i = 0; i < niveles; i++) { if (!(v in mem)) throw new Error("Segmentation fault"); v = mem[v]; } return v; }',
  [['seguir({100:200,200:42},100,2)', 42], ['seguir({100:7},100,1)', 7], ['seguir({},5,0)', 5], ['seguir({100:300},100,2)', Error]],
  ['Cada nivel lee la memoria en la dirección actual.', 'Con 0 niveles, devuelves el propio puntero.'], 'Un puntero es solo un número que es una dirección. Leer una dirección inválida provoca un segmentation fault.');
M('Asignador de memoria', 'malloc y free', 'v!', 'Construir un malloc simplificado', 'Crea `Monticulo` con `constructor(tamano)`, `reservar(n)` y `liberar(dir)`. `reservar` usa el primer hueco libre donde quepan n bytes (primer ajuste) y devuelve su dirección (desde 0) o null. `liberar` devuelve el bloque; liberar una dirección no reservada lanza un error (double free).',
  'class Monticulo { constructor(t) { this.t = t; this.usados = new Map(); } reservar(n) { const bs = [...this.usados].sort((a, b) => a[0] - b[0]); let dir = 0; for (const [d, tam] of bs) { if (d - dir >= n) break; dir = d + tam; } if (dir + n > this.t) return null; this.usados.set(dir, n); return dir; } liberar(d) { if (!this.usados.has(d)) throw new Error("Double free o puntero inválido"); this.usados.delete(d); } }',
  [['(() => { const h = new Monticulo(10); return [h.reservar(4), h.reservar(4), h.reservar(4)]; })()', [0, 4, null]], ['(() => { const h = new Monticulo(10); const a = h.reservar(4); h.reservar(4); h.liberar(a); return h.reservar(3); })()', 0], ['(() => { const h = new Monticulo(10); const a = h.reservar(2); h.liberar(a); h.liberar(a); })()', Error], ['(() => { const h = new Monticulo(8); h.reservar(3); const b = h.reservar(2); h.liberar(b); return h.reservar(5); })()', 3]],
  ['Recorre los bloques ocupados en orden de dirección buscando un hueco.', 'Un Map guarda dirección → tamaño.'], 'malloc real hace lo mismo con más estrategias. La fragmentación es la razón por la que el software de vuelo prohíbe reservar memoria durante la misión.');
M('Detectar fugas', 'Fugas de memoria', 'i', 'Analizar un registro como Valgrind', '`fugas(eventos)` recibe `["malloc 100", "free 100", "malloc 200"]` y devuelve las direcciones reservadas y nunca liberadas, en orden de reserva. Un free de algo no reservado lanza un error.',
  'function fugas(ev) { const vivos = new Set(); for (const e of ev) { const [op, d] = e.split(" "); if (op === "malloc") vivos.add(d); else if (!vivos.delete(d)) throw new Error("free inválido: " + d); } return [...vivos].map(Number); }',
  [['fugas(["malloc 100","free 100","malloc 200"])', [200]], ['fugas([])', []], ['fugas(["malloc 1","malloc 2"])', [1, 2]], ['fugas(["free 5"])', Error]],
  ['Un Set conserva el orden de inserción.', 'delete devuelve false si no existía.'], 'Una fuga pequeña en un programa que corre meses agota la memoria. Valgrind y AddressSanitizer encuentran estas fugas automáticamente.');

// ───────────────────────── C para sistemas embebidos
const { x: E, list: e } = exercises('embebidos', 'c-para-sistemas-embebidos', 'Lenguaje C', ['Lenguaje C', 'Operaciones con bits']);
E('Manipular un registro', 'Operaciones con bits', 'b!', 'Encender, apagar y alternar bits', '`aplicar(registro, op, bit)` devuelve el registro de 8 bits tras la operación: "set" enciende el bit, "clear" lo apaga y "toggle" lo invierte. Usa |, & y ^.',
  'function aplicar(r, op, bit) { const m = 1 << bit; return (op === "set" ? r | m : op === "clear" ? r & ~m : r ^ m) & 0xff; }',
  [['aplicar(0,"set",3)', 8], ['aplicar(255,"clear",0)', 254], ['aplicar(5,"toggle",0)', 4], ['aplicar(5,"toggle",1)', 7]],
  ['La máscara de un bit es 1 << bit.', 'Para apagar: AND con la máscara invertida.'], 'Encender un LED o un motor en un microcontrolador es, literalmente, poner un bit a 1 en un registro.', undefined,
  [{ src: '[|&^]', msg: 'Usa operadores de bits' }]);
E('Extraer un campo de bits', 'Registros de hardware', 'i', 'Leer varios bits de un registro', '`extraer(valor, inicio, ancho)` devuelve el número formado por los `ancho` bits que empiezan en la posición `inicio` (0 es el bit menos significativo).',
  'function extraer(v, inicio, ancho) { return (v >>> inicio) & ((1 << ancho) - 1); }',
  [['extraer(0b11010110,1,3)', 3], ['extraer(255,4,4)', 15], ['extraer(0b1000,3,1)', 1], ['extraer(0,0,8)', 0]],
  ['Desplaza a la derecha hasta que el campo quede al principio.', 'La máscara de ancho bits es (1 << ancho) - 1.'], 'Los sensores devuelven varios datos empaquetados en un mismo registro; los controladores los separan así.');
E('Búfer circular', 'Búferes circulares', 'i!', 'Guardar datos en memoria fija', 'Crea `BuferCircular` con `constructor(capacidad)`, `escribir(x)` (devuelve false si está lleno) y `leer()` (devuelve el más antiguo o null si está vacío). Usa un arreglo de tamaño fijo y dos índices, sin push ni shift.',
  'class BuferCircular { constructor(c) { this.d = new Array(c); this.c = c; this.ini = 0; this.n = 0; } escribir(x) { if (this.n === this.c) return false; this.d[(this.ini + this.n) % this.c] = x; this.n++; return true; } leer() { if (!this.n) return null; const x = this.d[this.ini]; this.ini = (this.ini + 1) % this.c; this.n--; return x; } }',
  [['(() => { const b = new BuferCircular(2); return [b.escribir(1), b.escribir(2), b.escribir(3), b.leer(), b.escribir(4), b.leer(), b.leer(), b.leer()]; })()', [true, true, false, 1, true, 2, 4, null]], ['new BuferCircular(1).leer()', null]],
  ['El índice de escritura es (inicio + cantidad) % capacidad.', 'Al leer, avanza el inicio dando la vuelta.'], 'Es la estructura estándar para recibir datos de un sensor o un puerto serie: memoria fija, sin reservas dinámicas y O(1).', undefined,
  [{ src: '\\.(push|shift)\\(', not: true, msg: 'Sin push ni shift' }]);
E('Suma de verificación', 'Tiempo real', 'b', 'Detectar datos corruptos', '`checksum(bytes)` devuelve el XOR de todos los bytes. `valido(bytes, suma)` devuelve true si coincide.',
  'function checksum(bs) { return bs.reduce((a, b) => a ^ b, 0); }\nfunction valido(bs, s) { return checksum(bs) === s; }',
  [['checksum([1,2,3])', 0], ['checksum([0xff,0x0f])', 0xf0], ['valido([10,20],30)', true], ['valido([10,20],31)', false]],
  ['XOR de un valor consigo mismo es 0.', 'reduce acumula desde 0.'], 'Las tramas de telemetría llevan sumas de verificación (o CRC, más robustos) para que la nave descarte datos dañados por la radiación o el ruido.', 'function checksum(bs) {\n  \n}\nfunction valido(bs, s) {\n  \n}');

export const matematicas = [...l, ...d, ...p, ...a, ...c, ...m, ...e];
