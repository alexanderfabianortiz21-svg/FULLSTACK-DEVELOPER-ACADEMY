import { exercises } from './short.ts';

// Ejercicios de las etapas 16 a 20: Python, algoritmos, ciencias de la computación,
// ingeniería de software y software de misión crítica.

// ───────────────────────── Python: fundamentos
const { x: F, list: f } = exercises('py', 'fundamentos-de-python', 'Python', ['Variables', 'Funciones'], 'PY');
F('Saludo con f-string', 'f-strings', 'p!', 'Construir texto con f-strings', 'Escribe `saludo(nombre, edad)` que devuelva `"Hola, Ana. Tienes 30 años."` usando una f-string.',
  `def saludo(nombre, edad):
    return f"Hola, {nombre}. Tienes {edad} años."`,
  [['saludo("Ana", 30)', 'Hola, Ana. Tienes 30 años.'], ['saludo("Luis", 7)', 'Hola, Luis. Tienes 7 años.'], ['saludo("Mía", 0)', 'Hola, Mía. Tienes 0 años.']],
  ['Una f-string empieza con f antes de las comillas.', 'Dentro, las variables van entre llaves: {nombre}.'], 'Las f-strings son la forma moderna de mezclar texto y valores en Python.', undefined,
  [{ src: 'f"|f\'', msg: 'Usa una f-string' }]);
F('Par o impar', 'Condicionales', 'p!', 'Decidir con if y else', '`par_o_impar(n)` devuelve `"par"` o `"impar"`.',
  `def par_o_impar(n):
    if n % 2 == 0:
        return "par"
    return "impar"`,
  [['par_o_impar(4)', 'par'], ['par_o_impar(7)', 'impar'], ['par_o_impar(0)', 'par'], ['par_o_impar(-3)', 'impar']],
  ['El operador % da el resto de la división.', 'Los bloques terminan en dos puntos y van con sangría.'], 'En Python el resto de un negativo entre 2 también es 0 o 1, así que la comprobación funciona siempre.');
F('Clasificar temperatura', 'Condicionales', 'p', 'Encadenar decisiones con elif', '`clasificar(t)` devuelve `"frío"` si t < 10, `"templado"` si t < 25 y `"calor"` en otro caso.',
  `def clasificar(t):
    if t < 10:
        return "frío"
    elif t < 25:
        return "templado"
    else:
        return "calor"`,
  [['clasificar(3)', 'frío'], ['clasificar(10)', 'templado'], ['clasificar(24.9)', 'templado'], ['clasificar(25)', 'calor']],
  ['elif es la forma corta de else if.', 'Python evalúa las condiciones en orden y se queda con la primera verdadera.'], 'Como cada rama ya excluye las anteriores, no hace falta repetir t >= 10.');
F('Tabla de multiplicar', 'Ciclos for y while', 'b!', 'Recorrer un rango con for', '`tabla(n)` devuelve la lista `[n*1, n*2, ..., n*10]`.',
  `def tabla(n):
    resultado = []
    for i in range(1, 11):
        resultado.append(n * i)
    return resultado`,
  [['tabla(2)', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]], ['tabla(0)', [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], ['tabla(-1)', [-1, -2, -3, -4, -5, -6, -7, -8, -9, -10]]],
  ['range(1, 11) va del 1 al 10: el final no se incluye.', 'append añade al final de la lista.'], 'range es la herramienta habitual para contar en Python; el final excluido evita errores de uno de más.');
F('Dígitos de un número', 'Ciclos for y while', 'b', 'Repetir mientras se cumpla una condición', '`contar_digitos(n)` devuelve cuántos dígitos tiene un entero no negativo, usando un ciclo while. `contar_digitos(0)` es 1.',
  `def contar_digitos(n):
    cuenta = 1
    while n >= 10:
        n //= 10
        cuenta += 1
    return cuenta`,
  [['contar_digitos(0)', 1], ['contar_digitos(7)', 1], ['contar_digitos(10)', 2], ['contar_digitos(98765)', 5]],
  ['// es la división entera: quita el último dígito.', 'Empieza contando 1: todo número tiene al menos un dígito.'], 'Dividir entre 10 hasta que quede un solo dígito es la forma clásica de contar cifras.', undefined,
  [{ src: '\\bwhile\\b', msg: 'Usa un ciclo while' }]);
F('Valor por defecto', 'Funciones', 'b', 'Definir parámetros con valor por defecto', '`precio_final(precio, impuesto=0.21)` devuelve el precio con el impuesto aplicado, redondeado a 2 decimales con `round`.',
  `def precio_final(precio, impuesto=0.21):
    return round(precio * (1 + impuesto), 2)`,
  [['precio_final(100)', 121], ['precio_final(100, 0.1)', 110], ['precio_final(9.99, 0)', 9.99], ['precio_final(19.99)', 24.19]],
  ['El valor por defecto se escribe en la definición: impuesto=0.21.', 'round(x, 2) redondea a dos decimales.'], 'Los parámetros por defecto evitan repetir el valor más común en cada llamada.');

// ───────────────────────── Python: colecciones
const { x: C, list: c } = exercises('pycol', 'colecciones-en-python', 'Python', ['Listas', 'Diccionarios'], 'PY');
C('Contar palabras', 'Diccionarios', 'b!', 'Contar apariciones con un diccionario', '`contar(texto)` devuelve un diccionario con cuántas veces aparece cada palabra. Separa por espacios y pasa todo a minúsculas.',
  `def contar(texto):
    cuenta = {}
    for palabra in texto.lower().split():
        cuenta[palabra] = cuenta.get(palabra, 0) + 1
    return cuenta`,
  [['contar("el sol y el mar")', { el: 2, sol: 1, y: 1, mar: 1 }], ['contar("Hola hola")', { hola: 2 }], ['contar("")', {}]],
  ['split() sin argumentos separa por cualquier espacio.', 'get(clave, 0) devuelve 0 si la clave aún no existe.'], 'Contar con un diccionario es uno de los patrones más usados en Python; collections.Counter lo hace en una línea.');
C('Cuadrados de pares', 'Comprensiones', 'b!', 'Transformar y filtrar con una comprensión', '`cuadrados_pares(nums)` devuelve los cuadrados de los números pares, en el mismo orden, usando una comprensión de listas.',
  `def cuadrados_pares(nums):
    return [n * n for n in nums if n % 2 == 0]`,
  [['cuadrados_pares([1, 2, 3, 4])', [4, 16]], ['cuadrados_pares([])', []], ['cuadrados_pares([-2, 5])', [4]]],
  ['La forma es [expresión for x in lista if condición].', 'La expresión es n * n.'], 'Una comprensión hace en una línea lo que en JavaScript harían filter y map.', undefined,
  [{ src: '\\[.+\\bfor\\b.+\\bin\\b.+\\]', msg: 'Usa una comprensión de listas' }]);
C('Únicos ordenados', 'Conjuntos', 'p', 'Eliminar repetidos con un conjunto', '`unicos(nums)` devuelve los valores sin repetir, ordenados de menor a mayor.',
  `def unicos(nums):
    return sorted(set(nums))`,
  [['unicos([3, 1, 3, 2, 1])', [1, 2, 3]], ['unicos([])', []], ['unicos([5, 5, 5])', [5]]],
  ['set() descarta los repetidos.', 'sorted() devuelve una lista nueva ordenada.'], 'Un conjunto no guarda duplicados y comprueba pertenencia en tiempo constante.');
C('Invertir diccionario', 'Diccionarios', 'b', 'Recorrer claves y valores con items()', '`invertir(d)` devuelve un diccionario nuevo donde los valores pasan a ser claves y las claves, valores.',
  `def invertir(d):
    return {valor: clave for clave, valor in d.items()}`,
  [['invertir({"a": "x", "b": "y"})', { x: 'a', y: 'b' }], ['invertir({})', {}], ['invertir({"uno": "1"})', { 1: 'uno' }]],
  ['items() da pares (clave, valor).', 'También existen las comprensiones de diccionarios: {k: v for ...}.'], 'Las comprensiones de diccionario construyen diccionarios nuevos sin modificar el original.');
C('Es palíndromo', 'Cadenas', 'b', 'Usar rebanadas de cadenas', '`es_palindromo(texto)` devuelve True si se lee igual al revés, ignorando mayúsculas y espacios.',
  `def es_palindromo(texto):
    limpio = texto.replace(" ", "").lower()
    return limpio == limpio[::-1]`,
  [['es_palindromo("Anita lava la tina")', true], ['es_palindromo("python")', false], ['es_palindromo("")', true], ['es_palindromo("Oso")', true]],
  ['texto[::-1] invierte una cadena.', 'replace(" ", "") quita los espacios.'], 'Las rebanadas [inicio:fin:paso] funcionan igual en listas, tuplas y cadenas.');
C('Agrupar por inicial', 'Diccionarios', 'i', 'Agrupar valores en listas', '`agrupar(nombres)` devuelve un diccionario cuya clave es la inicial en mayúscula y cuyo valor es la lista de nombres con esa inicial, en el orden original.',
  `def agrupar(nombres):
    grupos = {}
    for n in nombres:
        grupos.setdefault(n[0].upper(), []).append(n)
    return grupos`,
  [['agrupar(["ana", "Beto", "alba"])', { A: ['ana', 'alba'], B: ['Beto'] }], ['agrupar([])', {}], ['agrupar(["zoe"])', { Z: ['zoe'] }]],
  ['setdefault crea la lista la primera vez.', 'n[0] es la primera letra.'], 'Agrupar es la base de cualquier informe; collections.defaultdict(list) es la alternativa idiomática.');

// ───────────────────────── Python profesional
const { x: R, list: r } = exercises('pypro', 'python-profesional', 'Python', ['Clases', 'Excepciones'], 'PY');
R('Cuenta bancaria', 'Clases', 'i!', 'Definir una clase con estado y reglas', 'Crea la clase `Cuenta`. `Cuenta(saldo)` guarda el saldo inicial. `depositar(x)` y `retirar(x)` devuelven el saldo nuevo. Retirar más de lo que hay, o una cantidad no positiva en cualquiera de los dos métodos, lanza `ValueError`.',
  `class Cuenta:
    def __init__(self, saldo):
        self.saldo = saldo

    def depositar(self, x):
        if x <= 0:
            raise ValueError("La cantidad debe ser positiva")
        self.saldo += x
        return self.saldo

    def retirar(self, x):
        if x <= 0 or x > self.saldo:
            raise ValueError("Cantidad no válida")
        self.saldo -= x
        return self.saldo`,
  [['Cuenta(100).depositar(50)', 150], ['Cuenta(100).retirar(30)', 70], ['Cuenta(10).retirar(20)', Error], ['Cuenta(10).depositar(-5)', Error], ['Cuenta(0).saldo', 0]],
  ['__init__ recibe self y guarda los datos en self.saldo.', 'raise ValueError("…") detiene la operación.'], 'La clase protege sus reglas: nadie puede dejar el saldo negativo desde fuera usando los métodos.');
R('Convertir con seguridad', 'Excepciones', 'b!', 'Capturar una excepción con try y except', '`a_entero(texto)` devuelve el entero que representa el texto, o `None` si no se puede convertir.',
  `def a_entero(texto):
    try:
        return int(texto)
    except ValueError:
        return None`,
  [['a_entero("42")', 42], ['a_entero("hola")', null], ['a_entero("-7")', -7], ['a_entero("3.5")', null]],
  ['int("hola") lanza ValueError.', 'Captura solo ese tipo de error, no todos.'], 'Capturar la excepción concreta evita esconder errores que no esperabas.', undefined,
  [{ src: '\\bexcept\\b', msg: 'Usa try y except' }]);
R('Generador de pares', 'Generadores', 'i', 'Producir valores bajo demanda con yield', '`pares(n)` es un generador que produce los números pares desde 0 hasta n incluido. Las pruebas lo convierten en lista.',
  `def pares(n):
    for i in range(0, n + 1, 2):
        yield i`,
  [['list(pares(6))', [0, 2, 4, 6]], ['list(pares(0))', [0]], ['list(pares(5))', [0, 2, 4]]],
  ['yield entrega un valor y pausa la función.', 'range admite un tercer argumento: el paso.'], 'Un generador no crea la lista completa: produce cada valor cuando se pide, así ahorra memoria.', undefined,
  [{ src: '\\byield\\b', msg: 'Usa yield' }]);
R('Pila con clase', 'Clases', 'i', 'Encapsular una lista en una clase', 'Crea `Pila` con `apilar(x)`, `desapilar()` (devuelve el último y lo quita; con la pila vacía lanza `IndexError`) y `__len__` para que `len(pila)` funcione.',
  `class Pila:
    def __init__(self):
        self.datos = []

    def apilar(self, x):
        self.datos.append(x)

    def desapilar(self):
        if not self.datos:
            raise IndexError("La pila está vacía")
        return self.datos.pop()

    def __len__(self):
        return len(self.datos)`,
  [['(lambda p: (p.apilar(1), p.apilar(2), p.desapilar())[2])(Pila())', 2], ['len(Pila())', 0], ['Pila().desapilar()', Error], ['(lambda p: (p.apilar(5), len(p))[1])(Pila())', 1]],
  ['pop() quita y devuelve el último elemento.', '__len__ es un método especial: len() lo llama.'], 'Los métodos especiales (__len__, __str__, __eq__…) hacen que tus clases se comporten como los tipos de Python.');
R('Validar tipos', 'Tipado', 'b', 'Comprobar tipos en tiempo de ejecución', '`suma_segura(a, b)` devuelve a + b si ambos son `int` o `float` (pero no `bool`). Si no, lanza `TypeError`.',
  `def suma_segura(a: float, b: float) -> float:
    for v in (a, b):
        if isinstance(v, bool) or not isinstance(v, (int, float)):
            raise TypeError("Solo números")
    return a + b`,
  [['suma_segura(2, 3)', 5], ['suma_segura(1.5, 1)', 2.5], ['suma_segura("2", 3)', Error], ['suma_segura(True, 1)', Error]],
  ['isinstance(v, (int, float)) acepta varios tipos.', 'bool es un tipo de int en Python: compruébalo antes.'], 'Las anotaciones (a: float) documentan; isinstance comprueba de verdad al ejecutar.');

// ───────────────────────── Python en el mundo real
const { x: W, list: w } = exercises('pyreal', 'python-en-el-mundo-real', 'Python', ['Diccionarios', 'Módulos'], 'PY');
W('Leer CSV', 'CSV y JSON', 'i!', 'Usar el módulo csv de la biblioteca estándar', '`leer_csv(texto)` recibe el contenido de un CSV con cabecera y devuelve una lista de diccionarios. Usa `csv.DictReader` e `io.StringIO`.',
  `import csv
import io

def leer_csv(texto):
    return list(csv.DictReader(io.StringIO(texto)))`,
  [['leer_csv("nombre,edad\\nAna,30\\nLuis,7")', [{ nombre: 'Ana', edad: '30' }, { nombre: 'Luis', edad: '7' }]], ['leer_csv("a,b")', []], ['leer_csv("x\\n1")', [{ x: '1' }]]],
  ['io.StringIO convierte un texto en algo que se lee como un archivo.', 'DictReader usa la primera fila como claves.'], 'La biblioteca estándar de Python resuelve CSV, JSON, fechas y archivos sin instalar nada.',
  'import csv\nimport io\n\ndef leer_csv(texto):\n    # Escribe tu código aquí\n    pass');
W('Total de un pedido JSON', 'CSV y JSON', 'b!', 'Leer JSON con el módulo json', '`total(pedido_json)` recibe un texto JSON con la forma `{"lineas": [{"precio": 2.5, "cantidad": 2}]}` y devuelve la suma de precio por cantidad.',
  `import json

def total(pedido_json):
    pedido = json.loads(pedido_json)
    return sum(l["precio"] * l["cantidad"] for l in pedido["lineas"])`,
  [['total(\'{"lineas": [{"precio": 2.5, "cantidad": 2}, {"precio": 1, "cantidad": 3}]}\')', 8], ['total(\'{"lineas": []}\')', 0], ['total(\'{"lineas": [{"precio": 10, "cantidad": 1}]}\')', 10]],
  ['json.loads convierte texto en diccionarios y listas.', 'sum() acepta una expresión generadora.'], 'json.loads y json.dumps son el puente entre Python y cualquier API.',
  'import json\n\ndef total(pedido_json):\n    # Escribe tu código aquí\n    pass');
W('Renombrar archivos', 'Automatización', 'i', 'Planificar una automatización', '`nuevos_nombres(archivos)` recibe nombres como `"Foto 1.JPG"` y devuelve los nombres normalizados: minúsculas, espacios cambiados por guiones y la extensión `.jpeg` convertida en `.jpg`.',
  `def nuevos_nombres(archivos):
    salida = []
    for a in archivos:
        n = a.lower().replace(" ", "-")
        if n.endswith(".jpeg"):
            n = n[:-5] + ".jpg"
        salida.append(n)
    return salida`,
  [['nuevos_nombres(["Foto 1.JPG", "mi viaje.jpeg"])', ['foto-1.jpg', 'mi-viaje.jpg']], ['nuevos_nombres([])', []], ['nuevos_nombres(["a.png"])', ['a.png']]],
  ['endswith comprueba el final del texto.', 'Calcula los nombres primero; renombrar de verdad sería el último paso.'], 'Separar el cálculo (puro, fácil de probar) de la acción (os.rename) es la clave de una buena automatización.');
W('Validar petición', 'FastAPI', 'i', 'Validar datos como lo hace FastAPI', '`validar(datos)` comprueba un diccionario de registro: `email` debe contener "@" y `edad` debe ser un entero entre 13 y 120. Devuelve la lista de campos con error, en ese orden.',
  `def validar(datos):
    errores = []
    if "@" not in str(datos.get("email", "")):
        errores.append("email")
    edad = datos.get("edad")
    if not isinstance(edad, int) or isinstance(edad, bool) or not 13 <= edad <= 120:
        errores.append("edad")
    return errores`,
  [['validar({"email": "a@b.co", "edad": 20})', []], ['validar({"email": "ab.co", "edad": 20})', ['email']], ['validar({})', ['email', 'edad']], ['validar({"email": "a@b", "edad": 200})', ['edad']]],
  ['get devuelve None si falta la clave.', 'Python permite comparaciones encadenadas: 13 <= edad <= 120.'], 'FastAPI hace esto automáticamente con modelos de Pydantic y responde 422 con la lista de errores.');
W('Media móvil', 'pandas', 'v', 'Calcular lo que hace rolling().mean()', '`media_movil(valores, k)` devuelve las medias de cada ventana de k valores consecutivos, redondeadas a 2 decimales. Si hay menos de k valores, devuelve una lista vacía.',
  `def media_movil(valores, k):
    return [round(sum(valores[i:i + k]) / k, 2) for i in range(len(valores) - k + 1)]`,
  [['media_movil([1, 2, 3, 4], 2)', [1.5, 2.5, 3.5]], ['media_movil([5], 3)', []], ['media_movil([1, 1, 1], 3)', [1]], ['media_movil([1, 2, 4], 2)', [1.5, 3]]],
  ['valores[i:i + k] es la ventana que empieza en i.', 'Hay len(valores) - k + 1 ventanas.'], 'Es lo que calcula pandas con serie.rolling(k).mean(), muy usado para suavizar series de datos.');

// ───────────────────────── Complejidad algorítmica
const { x: K, list: k } = exercises('big-o', 'complejidad-algoritmica', 'Algoritmos', ['Arreglos', 'Ciclos']);
K('Duplicados en tiempo lineal', 'Notación Big O', 'b!', 'Bajar de O(n²) a O(n) con un Set', '`hayDuplicados(arr)` devuelve true si algún valor se repite. Debe recorrer el arreglo una sola vez usando un `Set`.',
  'function hayDuplicados(arr) { const vistos = new Set(); for (const x of arr) { if (vistos.has(x)) return true; vistos.add(x); } return false; }',
  [['hayDuplicados([1,2,3,1])', true], ['hayDuplicados([1,2,3])', false], ['hayDuplicados([])', false], ['hayDuplicados(["a","a"])', true]],
  ['Un Set responde has() en tiempo constante.', 'Comparar cada par de elementos sería O(n²).'], 'Cambiar memoria por tiempo: el Set ocupa O(n) pero convierte dos ciclos anidados en uno.', undefined,
  [{ src: 'new Set', msg: 'Usa un Set' }]);
K('Par que suma', 'Tiempo y memoria', 'i!', 'Resolver two-sum en O(n)', '`parQueSuma(nums, objetivo)` devuelve los índices `[i, j]` (i < j) de dos números que suman el objetivo, o `null` si no existen. Recorre una sola vez con un `Map`.',
  'function parQueSuma(nums, objetivo) { const visto = new Map(); for (let j = 0; j < nums.length; j++) { const falta = objetivo - nums[j]; if (visto.has(falta)) return [visto.get(falta), j]; visto.set(nums[j], j); } return null; }',
  [['parQueSuma([2,7,11,15],9)', [0, 1]], ['parQueSuma([3,2,4],6)', [1, 2]], ['parQueSuma([1,2],5)', null], ['parQueSuma([3,3],6)', [0, 1]]],
  ['Para cada número, pregunta si ya viste el que le falta.', 'Guarda número → índice en un Map.'], 'Es una de las preguntas de entrevista más famosas: la clave es recordar lo visto.');
K('Sumas de rangos', 'Compromisos', 'i', 'Precalcular para responder en O(1)', '`sumasDeRangos(nums, consultas)` recibe consultas `[i, j]` y devuelve, para cada una, la suma de nums[i] a nums[j] incluidos. Precalcula las sumas acumuladas.',
  'function sumasDeRangos(nums, consultas) { const p = [0]; for (const n of nums) p.push(p.at(-1) + n); return consultas.map(([i, j]) => p[j + 1] - p[i]); }',
  [['sumasDeRangos([1,2,3,4],[[0,1],[1,3],[2,2]])', [3, 9, 3]], ['sumasDeRangos([5],[[0,0]])', [5]], ['sumasDeRangos([1,-1,1],[[0,2]])', [1]]],
  ['p[k] es la suma de los k primeros elementos.', 'La suma de i a j es p[j+1] - p[i].'], 'Un precálculo O(n) convierte cada consulta de O(n) en O(1): vital cuando hay millones de consultas.');
K('Clasificar complejidad', 'Notación Big O', 'b', 'Reconocer las complejidades típicas', '`complejidad(algoritmo)` devuelve la notación Big O de estos algoritmos: "búsqueda binaria" → "O(log n)", "recorrer arreglo" → "O(n)", "ordenar por mezcla" → "O(n log n)", "comparar todos los pares" → "O(n^2)", "acceso por índice" → "O(1)". Cualquier otro → "desconocido".',
  'function complejidad(a) { return { "búsqueda binaria": "O(log n)", "recorrer arreglo": "O(n)", "ordenar por mezcla": "O(n log n)", "comparar todos los pares": "O(n^2)", "acceso por índice": "O(1)" }[a] ?? "desconocido"; }',
  [['complejidad("búsqueda binaria")', 'O(log n)'], ['complejidad("comparar todos los pares")', 'O(n^2)'], ['complejidad("acceso por índice")', 'O(1)'], ['complejidad("magia")', 'desconocido']],
  ['Un objeto sirve de tabla de consulta.', '?? da el valor por defecto.'], 'Saber reconocer estas cinco complejidades cubre la mayoría de las conversaciones técnicas.');

// ───────────────────────── Estructuras de datos
const { x: D, list: d } = exercises('estructuras', 'estructuras-de-datos', 'Algoritmos', ['Arreglos', 'Clases']);
D('Paréntesis balanceados', 'Pilas', 'i!', 'Usar una pila para emparejar símbolos', '`balanceado(s)` devuelve true si los símbolos `()[]{}` del texto están bien emparejados y anidados. Ignora cualquier otro carácter.',
  'function balanceado(s) { const par = { ")": "(", "]": "[", "}": "{" }, pila = []; for (const c of s) { if ("([{".includes(c)) pila.push(c); else if (c in par && pila.pop() !== par[c]) return false; } return pila.length === 0; }',
  [['balanceado("(a[b]{c})")', true], ['balanceado("(]")', false], ['balanceado("((")', false], ['balanceado("")', true], ['balanceado("}{")', false]],
  ['Al abrir, apila; al cerrar, desapila y compara.', 'Al final la pila debe quedar vacía.'], 'Los compiladores y los editores usan exactamente esta pila para revisar tu código.');
D('Cola con dos pilas', 'Colas', 'i', 'Construir una estructura con otra', 'Crea la clase `Cola` con `encolar(x)` y `desencolar()` (devuelve `undefined` si está vacía), usando solo dos arreglos con push y pop.',
  'class Cola { constructor() { this.entrada = []; this.salida = []; } encolar(x) { this.entrada.push(x); } desencolar() { if (!this.salida.length) while (this.entrada.length) this.salida.push(this.entrada.pop()); return this.salida.pop(); } }',
  [['(() => { const c = new Cola(); c.encolar(1); c.encolar(2); return c.desencolar(); })()', 1], ['(() => { const c = new Cola(); c.encolar(1); c.desencolar(); c.encolar(2); c.encolar(3); return [c.desencolar(), c.desencolar()]; })()', [2, 3]], ['new Cola().desencolar() === undefined', true]],
  ['La segunda pila invierte el orden de la primera.', 'Solo pasa elementos cuando la pila de salida está vacía.'], 'Cada elemento se mueve una sola vez: el coste amortizado de cada operación es O(1).');
D('Invertir lista enlazada', 'Listas enlazadas', 'i!', 'Cambiar punteros sin crear nodos', '`invertir(nodo)` recibe el primer nodo de una lista enlazada (`{ valor, siguiente }`, con `siguiente: null` al final) y devuelve el primer nodo de la lista invertida.',
  'function invertir(nodo) { let previo = null; while (nodo) { const sig = nodo.siguiente; nodo.siguiente = previo; previo = nodo; nodo = sig; } return previo; }',
  [['invertir({valor:1,siguiente:{valor:2,siguiente:{valor:3,siguiente:null}}})', { valor: 3, siguiente: { valor: 2, siguiente: { valor: 1, siguiente: null } } }], ['invertir(null)', null], ['invertir({valor:1,siguiente:null})', { valor: 1, siguiente: null }]],
  ['Necesitas tres referencias: previo, actual y siguiente.', 'Guarda el siguiente antes de cambiar el puntero.'], 'Invertir en el sitio usa O(1) de memoria: solo se reasignan punteros.');
D('Recorrido en orden', 'Árboles', 'i', 'Recorrer un árbol binario de búsqueda', '`enOrden(arbol)` recibe nodos `{ v, izq, der }` (los hijos pueden ser null) y devuelve los valores en orden: izquierda, nodo, derecha.',
  'function enOrden(a) { return a ? [...enOrden(a.izq), a.v, ...enOrden(a.der)] : []; }',
  [['enOrden({v:5,izq:{v:2,izq:null,der:null},der:{v:8,izq:{v:6,izq:null,der:null},der:null}})', [2, 5, 6, 8]], ['enOrden(null)', []], ['enOrden({v:1,izq:null,der:null})', [1]]],
  ['Caso base: un árbol vacío da una lista vacía.', 'En un árbol de búsqueda, el recorrido en orden sale ordenado.'], 'Los índices de las bases de datos son árboles (B-trees) y se recorren así para responder rangos.');
D('Caché LRU', 'Tablas hash', 'v', 'Combinar hash y orden de uso', 'Crea `LRU` con `constructor(capacidad)`, `obtener(clave)` (devuelve el valor o -1, y marca la clave como usada) y `poner(clave, valor)`. Al superar la capacidad se descarta la clave usada hace más tiempo.',
  'class LRU { constructor(c) { this.c = c; this.m = new Map(); } obtener(k) { if (!this.m.has(k)) return -1; const v = this.m.get(k); this.m.delete(k); this.m.set(k, v); return v; } poner(k, v) { this.m.delete(k); this.m.set(k, v); if (this.m.size > this.c) this.m.delete(this.m.keys().next().value); } }',
  [['(() => { const c = new LRU(2); c.poner("a",1); c.poner("b",2); c.obtener("a"); c.poner("c",3); return [c.obtener("a"), c.obtener("b"), c.obtener("c")]; })()', [1, -1, 3]], ['new LRU(1).obtener("x")', -1], ['(() => { const c = new LRU(1); c.poner("a",1); c.poner("a",2); return c.obtener("a"); })()', 2]],
  ['Un Map recuerda el orden de inserción.', 'Para marcar como usada, borra y vuelve a insertar.'], 'Los navegadores, las CPU y Redis usan políticas LRU para decidir qué olvidar.');
D('Distancias en un grafo', 'Grafos', 'v', 'Recorrer un grafo en anchura (BFS)', '`distancias(grafo, inicio)` recibe una lista de adyacencia como `{ a: ["b"], b: [] }` y devuelve un objeto con la distancia mínima en aristas desde inicio a cada nodo alcanzable.',
  'function distancias(g, inicio) { const dist = { [inicio]: 0 }, cola = [inicio]; while (cola.length) { const n = cola.shift(); for (const v of g[n] ?? []) if (!(v in dist)) { dist[v] = dist[n] + 1; cola.push(v); } } return dist; }',
  [['distancias({a:["b","c"],b:["d"],c:["d"],d:[]},"a")', { a: 0, b: 1, c: 1, d: 2 }], ['distancias({a:[]},"a")', { a: 0 }], ['distancias({a:["b"],b:["a"],c:[]},"a")', { a: 0, b: 1 }]],
  ['BFS usa una cola: primero los vecinos, luego los vecinos de los vecinos.', 'Marca un nodo al descubrirlo para no repetirlo.'], 'BFS encuentra el camino más corto en grafos sin pesos: redes sociales, mapas, enrutamiento.');

// ───────────────────────── Técnicas algorítmicas (en Python)
const { x: T, list: t } = exercises('tecnicas', 'tecnicas-algoritmicas', 'Algoritmos', ['Python', 'Recursión'], 'PY');
T('Búsqueda binaria', 'Búsqueda binaria', 'i!', 'Buscar en O(log n)', '`buscar(lista, x)` recibe una lista ordenada y devuelve la posición de x, o -1 si no está. No uses `index` ni `in`.',
  `def buscar(lista, x):
    izq, der = 0, len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == x:
            return medio
        if lista[medio] < x:
            izq = medio + 1
        else:
            der = medio - 1
    return -1`,
  [['buscar([1, 3, 5, 7, 9], 7)', 3], ['buscar([1, 3, 5], 4)', -1], ['buscar([], 1)', -1], ['buscar([2], 2)', 0], ['buscar(list(range(0, 1000, 2)), 998)', 499]],
  ['Mira el centro y descarta la mitad que no puede contenerlo.', 'El ciclo sigue mientras izq <= der.'], 'Con un millón de elementos, la búsqueda binaria necesita como mucho 20 comparaciones.', undefined,
  [{ src: '\\.index\\(|\\bin\\s+lista\\b', not: true, msg: 'Sin index ni in' }]);
T('Ordenamiento por mezcla', 'Divide y vencerás', 'v!', 'Dividir, resolver y combinar', '`ordenar(lista)` devuelve una lista nueva ordenada con merge sort. No uses `sorted` ni `sort`.',
  `def ordenar(lista):
    if len(lista) <= 1:
        return lista[:]
    medio = len(lista) // 2
    a, b = ordenar(lista[:medio]), ordenar(lista[medio:])
    res, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i]); i += 1
        else:
            res.append(b[j]); j += 1
    return res + a[i:] + b[j:]`,
  [['ordenar([5, 2, 9, 1, 5])', [1, 2, 5, 5, 9]], ['ordenar([])', []], ['ordenar([3])', [3]], ['ordenar([4, 3, 2, 1])', [1, 2, 3, 4]]],
  ['Caso base: una lista de 0 o 1 elementos ya está ordenada.', 'Mezclar dos listas ordenadas es tomar siempre el menor de los dos frentes.'], 'Merge sort garantiza O(n log n) en todos los casos y es estable; es la base de Timsort, el algoritmo de sorted().', undefined,
  [{ src: '\\bsorted\\(|\\.sort\\(', not: true, msg: 'Sin sorted ni sort' }]);
T('Formas de subir una escalera', 'Programación dinámica', 'i', 'Reutilizar resultados de subproblemas', '`formas(n)` devuelve de cuántas maneras se suben n escalones dando pasos de 1 o 2. `formas(0)` es 1. Debe funcionar rápido con n = 70.',
  `def formas(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a`,
  [['formas(0)', 1], ['formas(1)', 1], ['formas(4)', 5], ['formas(10)', 89], ['formas(70)', 308061521170129]],
  ['Para llegar al escalón n vienes del n-1 o del n-2.', 'Guarda solo los dos últimos resultados.'], 'La recursión ingenua repite el mismo cálculo millones de veces; la programación dinámica lo calcula una vez.');
T('Cambio con menos monedas', 'Programación dinámica', 'v', 'Construir una tabla de soluciones', '`min_monedas(monedas, total)` devuelve el menor número de monedas que suman el total, o -1 si no es posible.',
  `def min_monedas(monedas, total):
    inf = float("inf")
    mejor = [0] + [inf] * total
    for v in range(1, total + 1):
        for m in monedas:
            if m <= v and mejor[v - m] + 1 < mejor[v]:
                mejor[v] = mejor[v - m] + 1
    return mejor[total] if mejor[total] != inf else -1`,
  [['min_monedas([1, 2, 5], 11)', 3], ['min_monedas([2], 3)', -1], ['min_monedas([1], 0)', 0], ['min_monedas([1, 3, 4], 6)', 2]],
  ['mejor[v] es el mínimo de monedas para pagar v.', 'Para cada moneda m, mejor[v] puede ser mejor[v - m] + 1.'], 'Elegir siempre la moneda más grande falla con [1, 3, 4] y 6; la tabla prueba todas las opciones.');
T('Reuniones solapadas', 'Algoritmos voraces', 'i', 'Ordenar y decidir de forma voraz', '`fusionar(intervalos)` recibe pares `[inicio, fin]` y devuelve los intervalos fusionados donde se solapan (también si uno empieza justo donde acaba otro), ordenados por inicio.',
  `def fusionar(intervalos):
    res = []
    for ini, fin in sorted(intervalos):
        if res and ini <= res[-1][1]:
            res[-1][1] = max(res[-1][1], fin)
        else:
            res.append([ini, fin])
    return res`,
  [['fusionar([[1, 3], [2, 6], [8, 10]])', [[1, 6], [8, 10]]], ['fusionar([])', []], ['fusionar([[5, 6], [1, 5]])', [[1, 6]]], ['fusionar([[1, 10], [2, 3]])', [[1, 10]]]],
  ['Ordena por inicio primero.', 'Compara cada intervalo solo con el último fusionado.'], 'Ordenar primero convierte un problema de todos contra todos en una sola pasada.');
T('Permutaciones', 'Recursión', 'v', 'Explorar todas las opciones con backtracking', '`permutaciones(xs)` devuelve todas las ordenaciones de la lista, en orden lexicográfico de posiciones (como itertools.permutations), cada una como lista. No uses itertools.',
  `def permutaciones(xs):
    if len(xs) <= 1:
        return [xs[:]]
    res = []
    for i in range(len(xs)):
        for resto in permutaciones(xs[:i] + xs[i + 1:]):
            res.append([xs[i]] + resto)
    return res`,
  [['permutaciones([1, 2, 3])', [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]], ['permutaciones([])', [[]]], ['permutaciones(["a"])', [['a']]]],
  ['Elige el primero, permuta el resto.', 'El caso base es una lista de 0 o 1 elementos.'], 'Hay n! permutaciones: con 10 elementos ya son 3,6 millones. Por eso la exploración exhaustiva se reserva para problemas pequeños.', undefined,
  [{ src: 'itertools', not: true, msg: 'Sin itertools' }]);

// ───────────────────────── La máquina por dentro
const { x: M, list: m } = exercises('maquina', 'la-maquina-por-dentro', 'Ciencias de la computación', ['Ciclos', 'Cadenas']);
M('Decimal a binario', 'Binario y hexadecimal', 'b!', 'Convertir con divisiones sucesivas', '`aBinario(n)` devuelve el texto binario de un entero no negativo, sin usar `toString(2)`.',
  'function aBinario(n) { if (n === 0) return "0"; let s = ""; while (n > 0) { s = (n % 2) + s; n = Math.floor(n / 2); } return s; }',
  [['aBinario(0)', '0'], ['aBinario(5)', '101'], ['aBinario(255)', '11111111'], ['aBinario(1024)', '10000000000']],
  ['El resto de dividir entre 2 es el último bit.', 'Los bits se van añadiendo por la izquierda.'], 'Así guarda la memoria cualquier número: como potencias de 2.', undefined,
  [{ src: 'toString\\(\\s*2', not: true, msg: 'Sin toString(2)' }]);
M('Complemento a dos', 'Representación de datos', 'i', 'Representar negativos en 8 bits', '`a8Bits(n)` devuelve los 8 bits de un entero entre -128 y 127 en complemento a dos. Fuera de rango lanza un error.',
  'function a8Bits(n) { if (n < -128 || n > 127) throw new RangeError("Fuera de rango"); return ((n + 256) % 256).toString(2).padStart(8, "0"); }',
  [['a8Bits(5)', '00000101'], ['a8Bits(-1)', '11111111'], ['a8Bits(-128)', '10000000'], ['a8Bits(127)', '01111111'], ['a8Bits(200)', Error]],
  ['Un negativo n se guarda como 256 + n.', 'padStart completa con ceros a la izquierda.'], 'El complemento a dos permite que el mismo circuito sume positivos y negativos.');
M('Potencia de dos', 'CPU', 'b', 'Operar directamente con bits', '`esPotenciaDeDos(n)` devuelve true si n es una potencia de 2 (1, 2, 4, 8…), usando el operador `&`.',
  'function esPotenciaDeDos(n) { return n > 0 && (n & (n - 1)) === 0; }',
  [['esPotenciaDeDos(1)', true], ['esPotenciaDeDos(64)', true], ['esPotenciaDeDos(6)', false], ['esPotenciaDeDos(0)', false], ['esPotenciaDeDos(-8)', false]],
  ['Una potencia de 2 tiene un solo bit encendido.', 'n - 1 apaga ese bit y enciende los de su derecha.'], 'Los trucos de bits se usan en gráficos, compresión y sistemas embebidos donde cada ciclo cuenta.', undefined,
  [{ src: '&', msg: 'Usa el operador &' }]);
M('Color hexadecimal', 'Binario y hexadecimal', 'b', 'Convertir a base 16', '`aHex(r, g, b)` devuelve el color en formato `#rrggbb` en minúsculas.',
  'function aHex(r, g, b) { return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join(""); }',
  [['aHex(255,0,128)', '#ff0080'], ['aHex(0,0,0)', '#000000'], ['aHex(16,32,48)', '#102030']],
  ['toString(16) convierte a hexadecimal.', 'Cada canal ocupa dos dígitos.'], 'Un dígito hexadecimal representa 4 bits: por eso es la forma cómoda de leer memoria y colores.');
M('Pila de llamadas', 'Memoria', 'i', 'Simular la pila de ejecución', '`profundidadMaxima(eventos)` recibe una lista como `["entra f", "entra g", "sale g", "sale f"]` y devuelve la máxima cantidad de funciones activas a la vez.',
  'function profundidadMaxima(ev) { let p = 0, max = 0; for (const e of ev) { p += e.startsWith("entra") ? 1 : -1; max = Math.max(max, p); } return max; }',
  [['profundidadMaxima(["entra f","entra g","sale g","sale f"])', 2], ['profundidadMaxima([])', 0], ['profundidadMaxima(["entra a","sale a","entra b","sale b"])', 1]],
  ['Cada llamada suma un marco a la pila; cada retorno lo quita.', 'Lleva un contador y su máximo.'], 'Cuando la profundidad supera la memoria de la pila ocurre el famoso stack overflow.');

// ───────────────────────── Sistemas operativos y concurrencia
const { x: S, list: s } = exercises('so', 'sistemas-operativos-y-concurrencia', 'Ciencias de la computación', ['Colas', 'Grafos']);
S('Planificador round robin', 'Planificación', 'i!', 'Simular cómo reparte la CPU un sistema operativo', '`roundRobin(tareas, quantum)` recibe `[{ id, duracion }]`. Cada tarea usa la CPU como mucho `quantum` unidades y vuelve al final de la cola. Devuelve los ids en el orden en que terminan.',
  'function roundRobin(tareas, q) { const cola = tareas.map((t) => ({ ...t })), fin = []; while (cola.length) { const t = cola.shift(); t.duracion -= q; if (t.duracion > 0) cola.push(t); else fin.push(t.id); } return fin; }',
  [['roundRobin([{id:"A",duracion:3},{id:"B",duracion:1},{id:"C",duracion:2}],1)', ['B', 'C', 'A']], ['roundRobin([],2)', []], ['roundRobin([{id:"A",duracion:5},{id:"B",duracion:2}],2)', ['B', 'A']]],
  ['Usa una cola: saca del principio, vuelve a poner al final.', 'Copia las tareas para no modificar las originales.'], 'Así consigue tu sistema operativo que cientos de programas parezcan ejecutarse a la vez en pocos núcleos.');
S('Detectar interbloqueo', 'Bloqueos e interbloqueos', 'v!', 'Buscar ciclos en el grafo de espera', '`hayInterbloqueo(espera)` recibe `{ P1: ["P2"], P2: ["P1"] }` (quién espera a quién) y devuelve true si existe un ciclo.',
  'function hayInterbloqueo(g) { const estado = {}; const visita = (n) => { if (estado[n] === 1) return true; if (estado[n] === 2) return false; estado[n] = 1; for (const v of g[n] ?? []) if (visita(v)) return true; estado[n] = 2; return false; }; return Object.keys(g).some(visita); }',
  [['hayInterbloqueo({P1:["P2"],P2:["P1"]})', true], ['hayInterbloqueo({P1:["P2"],P2:[]})', false], ['hayInterbloqueo({A:["B"],B:["C"],C:["A"]})', true], ['hayInterbloqueo({})', false]],
  ['Recorre en profundidad marcando los nodos «en curso».', 'Si llegas a un nodo en curso, hay un ciclo.'], 'Las bases de datos ejecutan este algoritmo para detectar transacciones que se esperan mutuamente y abortar una.');
S('Orden de compilación', 'Procesos', 'i', 'Ordenar tareas con dependencias', '`ordenTareas(deps)` recibe `{ tarea: [dependencias] }` y devuelve un orden válido: cada tarea después de sus dependencias. Entre varias tareas listas, elige la primera en orden alfabético.',
  'function ordenTareas(deps) { const pend = new Map(Object.entries(deps).map(([k, v]) => [k, new Set(v)])), res = []; while (pend.size) { const listo = [...pend].filter(([, v]) => [...v].every((d) => res.includes(d))).map(([k]) => k).sort()[0]; if (listo === undefined) throw new Error("Hay un ciclo"); res.push(listo); pend.delete(listo); } return res; }',
  [['ordenTareas({app:["lib","ui"],lib:[],ui:["lib"]})', ['lib', 'ui', 'app']], ['ordenTareas({})', []], ['ordenTareas({b:[],a:[]})', ['a', 'b']], ['ordenTareas({a:["b"],b:["a"]})', Error]],
  ['Una tarea está lista cuando todas sus dependencias ya están en el resultado.', 'Si ninguna está lista y quedan tareas, hay un ciclo.'], 'Es el orden topológico: lo usan npm, make, Docker y los planificadores de CI.');
S('Condición de carrera', 'Condiciones de carrera', 'i', 'Ver cómo se pierden actualizaciones', '`simular(pasos)` simula dos hilos que leen y escriben un contador compartido que empieza en 0. Cada paso es `"A lee"`, `"A escribe"`, `"B lee"` o `"B escribe"`; escribir guarda lo leído más 1. Devuelve el valor final.',
  'function simular(pasos) { let contador = 0; const leido = {}; for (const p of pasos) { const [h, accion] = p.split(" "); if (accion === "lee") leido[h] = contador; else contador = leido[h] + 1; } return contador; }',
  [['simular(["A lee","A escribe","B lee","B escribe"])', 2], ['simular(["A lee","B lee","A escribe","B escribe"])', 1], ['simular([])', 0]],
  ['Guarda lo que leyó cada hilo por separado.', 'Si ambos leen antes de escribir, uno pisa al otro.'], 'Por eso existen los mutex y las operaciones atómicas: «leer y escribir» debe ser indivisible.');

// ───────────────────────── Redes a fondo
const { x: N, list: n } = exercises('redes', 'redes-a-fondo', 'Ciencias de la computación', ['Cadenas', 'Operaciones con bits']);
N('Misma subred', 'Direcciones y subredes', 'v!', 'Aplicar una máscara de red', '`mismaSubred(ip1, ip2, prefijo)` devuelve true si dos IPv4 están en la misma red con el prefijo dado (por ejemplo 24 para /24).',
  'function mismaSubred(a, b, p) { const num = (ip) => ip.split(".").reduce((n, o) => n * 256 + Number(o), 0); const bloque = 2 ** (32 - p); return Math.floor(num(a) / bloque) === Math.floor(num(b) / bloque); }',
  [['mismaSubred("192.168.1.10","192.168.1.200",24)', true], ['mismaSubred("192.168.1.10","192.168.2.10",24)', false], ['mismaSubred("10.0.0.1","10.255.0.1",8)', true], ['mismaSubred("10.0.0.1","10.0.0.2",32)', false]],
  ['Una IPv4 es un número de 32 bits.', 'Dos direcciones están en la misma red si coinciden sus primeros p bits.'], 'Los routers toman esta decisión millones de veces por segundo para saber si un paquete se entrega directo o se reenvía.');
N('Analizar URL', 'Modelo TCP/IP', 'b', 'Separar las partes de una URL', '`partes(url)` devuelve `{ protocolo, host, puerto, ruta }`. Si no hay puerto, usa 443 para https y 80 para http. Si no hay ruta, usa "/". No uses la clase URL.',
  'function partes(url) { const [protocolo, resto] = url.split("://"); const i = resto.indexOf("/"); const hp = i < 0 ? resto : resto.slice(0, i); const ruta = i < 0 ? "/" : resto.slice(i); const [host, p] = hp.split(":"); return { protocolo, host, puerto: p ? Number(p) : protocolo === "https" ? 443 : 80, ruta }; }',
  [['partes("https://ejemplo.com/a/b")', { protocolo: 'https', host: 'ejemplo.com', puerto: 443, ruta: '/a/b' }], ['partes("http://localhost:3000")', { protocolo: 'http', host: 'localhost', puerto: 3000, ruta: '/' }], ['partes("http://x.org/")', { protocolo: 'http', host: 'x.org', puerto: 80, ruta: '/' }]],
  ['Separa primero por "://".', 'La ruta empieza en la primera barra después del host.'], 'El navegador hace este análisis antes de resolver el DNS y abrir la conexión TCP.', undefined,
  [{ src: 'new URL', not: true, msg: 'Sin la clase URL' }]);
N('Reintento exponencial', 'TCP y UDP', 'i', 'Calcular esperas entre reintentos', '`esperas(intentos, base, maximo)` devuelve la lista de esperas en milisegundos: base, base*2, base*4… sin superar nunca `maximo`.',
  'function esperas(intentos, base, maximo) { return Array.from({ length: intentos }, (_, i) => Math.min(base * 2 ** i, maximo)); }',
  [['esperas(4,100,1000)', [100, 200, 400, 800]], ['esperas(5,500,2000)', [500, 1000, 2000, 2000, 2000]], ['esperas(0,100,1000)', []]],
  ['2 ** i duplica en cada intento.', 'Math.min pone el techo.'], 'TCP retransmite con esperas que crecen; los clientes de APIs hacen lo mismo para no saturar un servidor que ya sufre.');
N('Cabeceras HTTP', 'HTTP/2 y HTTP/3', 'b', 'Leer cabeceras en texto plano', '`cabeceras(texto)` recibe líneas `Nombre: valor` separadas por saltos de línea y devuelve un objeto con los nombres en minúsculas. Ignora líneas sin dos puntos.',
  'function cabeceras(t) { const o = {}; for (const l of t.split("\\n")) { const i = l.indexOf(":"); if (i > 0) o[l.slice(0, i).trim().toLowerCase()] = l.slice(i + 1).trim(); } return o; }',
  [['cabeceras("Content-Type: text/html\\nHost: a.com")', { 'content-type': 'text/html', host: 'a.com' }], ['cabeceras("")', {}], ['cabeceras("X: a:b\\nbasura")', { x: 'a:b' }]],
  ['Corta solo en los primeros dos puntos: el valor puede contener más.', 'Los nombres de cabecera no distinguen mayúsculas.'], 'HTTP/1.1 viaja como texto; HTTP/2 y HTTP/3 comprimen estas mismas cabeceras en binario.');

// ───────────────────────── Requisitos y diseño
const { x: Q, list: q } = exercises('requisitos', 'requisitos-y-diseno', 'Ingeniería de software', ['Cadenas', 'Objetos']);
Q('Historia de usuario', 'Historias de usuario', 'b!', 'Validar el formato de una historia', '`esHistoria(texto)` devuelve true si sigue el formato «Como [rol], quiero [acción] para [beneficio]» (sin distinguir mayúsculas, con la coma opcional y las tres partes no vacías).',
  'function esHistoria(t) { return /^como\\s+\\S.*?,?\\s+quiero\\s+\\S.*?\\s+para\\s+\\S.*$/i.test(t.trim()); }',
  [['esHistoria("Como estudiante, quiero guardar mi progreso para continuar otro día")', true], ['esHistoria("Quiero un botón azul")', false], ['esHistoria("como admin quiero ver usuarios para ayudarles")', true], ['esHistoria("Como , quiero  para ")', false]],
  ['Una expresión regular con /i ignora mayúsculas.', '\\S exige al menos un carácter visible en cada parte.'], 'El formato obliga a pensar en quién lo necesita y por qué, no solo en qué construir.');
Q('Priorizar con MoSCoW', 'Requisitos', 'i', 'Ordenar requisitos por prioridad', '`priorizar(reqs)` recibe `[{ id, prioridad }]` con prioridad "must", "should", "could" o "wont" y devuelve los ids ordenados en ese orden, manteniendo el orden original dentro de cada grupo. Los "wont" no aparecen.',
  'function priorizar(reqs) { const orden = ["must", "should", "could"]; return orden.flatMap((p) => reqs.filter((r) => r.prioridad === p).map((r) => r.id)); }',
  [['priorizar([{id:1,prioridad:"could"},{id:2,prioridad:"must"},{id:3,prioridad:"wont"},{id:4,prioridad:"must"}])', [2, 4, 1]], ['priorizar([])', []], ['priorizar([{id:"a",prioridad:"should"}])', ['a']]],
  ['Recorre las prioridades en orden y filtra en cada una.', 'flatMap une los grupos.'], 'MoSCoW hace explícito qué se queda fuera, que es la decisión más difícil de un proyecto.');
Q('Criterios de aceptación', 'Criterios de aceptación', 'i', 'Leer escenarios Dado/Cuando/Entonces', '`escenario(texto)` recibe tres líneas que empiezan por "Dado", "Cuando" y "Entonces" (en ese orden) y devuelve `{ dado, cuando, entonces }` con el resto de cada línea. Si falta alguna o el orden es otro, lanza un error.',
  'function escenario(t) { const ls = t.split("\\n").map((l) => l.trim()).filter(Boolean); const k = ["Dado", "Cuando", "Entonces"]; if (ls.length !== 3 || ls.some((l, i) => !l.startsWith(k[i] + " "))) throw new Error("Escenario incompleto"); const [dado, cuando, entonces] = ls.map((l, i) => l.slice(k[i].length + 1).trim()); return { dado, cuando, entonces }; }',
  [['escenario("Dado un carrito vacío\\nCuando añado un libro\\nEntonces el total es 10")', { dado: 'un carrito vacío', cuando: 'añado un libro', entonces: 'el total es 10' }], ['escenario("Cuando algo\\nDado otro\\nEntonces fin")', Error], ['escenario("Dado a")', Error]],
  ['Divide por líneas y descarta las vacías.', 'Comprueba el prefijo de cada línea según su posición.'], 'Los criterios en formato Gherkin se pueden convertir en pruebas automáticas: el requisito y la prueba son lo mismo.');

// ───────────────────────── Patrones de diseño
const { x: P, list: p } = exercises('patrones', 'patrones-de-diseno', 'Ingeniería de software', ['Clases', 'Funciones de orden superior']);
P('Patrón Strategy', 'De comportamiento', 'b!', 'Intercambiar algoritmos sin if encadenados', '`costoEnvio(tipo, peso)`: "normal" cuesta 5 + peso, "express" cuesta 10 + peso * 2 y "recogida" cuesta 0. Usa un objeto de estrategias, sin if ni switch. Con un tipo desconocido lanza un error.',
  'const ESTRATEGIAS = { normal: (p) => 5 + p, express: (p) => 10 + p * 2, recogida: () => 0 };\nfunction costoEnvio(tipo, peso) { const e = ESTRATEGIAS[tipo]; if (!e) throw new Error("Tipo desconocido"); return e(peso); }',
  [['costoEnvio("normal",2)', 7], ['costoEnvio("express",2)', 14], ['costoEnvio("recogida",50)', 0], ['costoEnvio("dron",1)', Error]],
  ['Cada estrategia es una función guardada con su nombre.', 'Añadir un tipo nuevo no toca el resto del código.'], 'Strategy cumple el principio abierto/cerrado: se amplía añadiendo, no modificando.', 'function costoEnvio(tipo, peso) {\n  \n}',
  [{ src: '\\bswitch\\b', not: true, msg: 'Sin switch' }]);
P('Patrón Observer', 'De comportamiento', 'i!', 'Avisar a varios interesados de un cambio', 'Crea la clase `Emisor` con `on(evento, fn)` y `emitir(evento, dato)`. `emitir` llama a todas las funciones registradas para ese evento, en orden, y devuelve cuántas llamó.',
  'class Emisor { constructor() { this.subs = {}; } on(e, fn) { (this.subs[e] ??= []).push(fn); } emitir(e, d) { const fs = this.subs[e] ?? []; fs.forEach((f) => f(d)); return fs.length; } }',
  [['(() => { const e = new Emisor(), log = []; e.on("x", (d) => log.push(d)); e.on("x", (d) => log.push(d * 2)); e.emitir("x", 5); return log; })()', [5, 10]], ['new Emisor().emitir("nada", 1)', 0], ['(() => { const e = new Emisor(); e.on("a", () => {}); return e.emitir("a"); })()', 1]],
  ['Guarda una lista de funciones por evento.', '??= crea la lista la primera vez.'], 'Los eventos del DOM, los WebSockets y Node.js entero están construidos sobre este patrón.');
P('Patrón Adapter', 'Estructurales', 'b', 'Traducir una interfaz a otra', 'Un proveedor antiguo devuelve `{ temp_f, hum }`. Escribe `adaptar(dato)` que devuelva `{ temperaturaC, humedad }`, con la temperatura en Celsius redondeada a 1 decimal.',
  'function adaptar(d) { return { temperaturaC: Math.round(((d.temp_f - 32) * 5 / 9) * 10) / 10, humedad: d.hum }; }',
  [['adaptar({temp_f:212,hum:40})', { temperaturaC: 100, humedad: 40 }], ['adaptar({temp_f:32,hum:0})', { temperaturaC: 0, humedad: 0 }], ['adaptar({temp_f:100,hum:55})', { temperaturaC: 37.8, humedad: 55 }]],
  ['C = (F - 32) × 5 / 9.', 'Para un decimal: multiplica por 10, redondea y divide.'], 'El adaptador aísla tu código del formato ajeno: si el proveedor cambia, solo cambias el adaptador.');
P('Patrón Decorator', 'Estructurales', 'i', 'Añadir comportamiento sin modificar la función', '`conCache(fn)` devuelve una función que se comporta como fn de un argumento, pero guarda los resultados: si se repite el argumento, no vuelve a llamar a fn. La función devuelta tiene la propiedad `llamadas` con cuántas veces se ejecutó fn.',
  'function conCache(fn) { const m = new Map(); const g = (x) => { if (!m.has(x)) { g.llamadas++; m.set(x, fn(x)); } return m.get(x); }; g.llamadas = 0; return g; }',
  [['(() => { const f = conCache((x) => x * 2); f(2); f(2); f(3); return [f(2), f.llamadas]; })()', [4, 2]], ['conCache((x) => x).llamadas', 0], ['(() => { const f = conCache(() => undefined); f(1); f(1); return f.llamadas; })()', 1]],
  ['Un Map guarda argumento → resultado.', 'Usa has(), no el valor, para saber si ya se calculó.'], 'Memoizar envolviendo es un decorador: la función original no cambia y el efecto se puede quitar.');
P('Patrón Factory', 'Creacionales', 'b', 'Centralizar la creación de objetos', '`crearUsuario(tipo, nombre)` devuelve `{ nombre, rol, permisos }`: "admin" tiene permisos ["leer","escribir","borrar"], "editor" ["leer","escribir"] y "lector" ["leer"]. Con otro tipo lanza un error.',
  'function crearUsuario(tipo, nombre) { const P = { admin: ["leer", "escribir", "borrar"], editor: ["leer", "escribir"], lector: ["leer"] }; if (!P[tipo]) throw new Error("Tipo desconocido"); return { nombre, rol: tipo, permisos: [...P[tipo]] }; }',
  [['crearUsuario("editor","Ana")', { nombre: 'Ana', rol: 'editor', permisos: ['leer', 'escribir'] }], ['crearUsuario("lector","Luis").permisos', ['leer']], ['crearUsuario("dios","X")', Error]],
  ['Una tabla de permisos por tipo.', 'Copia el arreglo para que nadie modifique la tabla.'], 'Si mañana cambian los permisos de un rol, se cambia en un solo lugar.');

// ───────────────────────── Diseño de sistemas
const { x: Y, list: y } = exercises('sistemas', 'diseno-de-sistemas', 'Ingeniería de software', ['Objetos', 'Clases']);
Y('Limitador de peticiones', 'Escalabilidad', 'i!', 'Implementar una ventana fija', 'Crea `Limitador` con `constructor(maximo, ventanaMs)` y `permitir(cliente, ahora)`: devuelve true si el cliente lleva menos de `maximo` peticiones en la ventana actual (`Math.floor(ahora / ventanaMs)`) y la cuenta.',
  'class Limitador { constructor(max, v) { this.max = max; this.v = v; this.c = new Map(); } permitir(cli, ahora) { const k = cli + ":" + Math.floor(ahora / this.v); const n = this.c.get(k) ?? 0; if (n >= this.max) return false; this.c.set(k, n + 1); return true; } }',
  [['(() => { const l = new Limitador(2, 1000); return [l.permitir("a",0), l.permitir("a",10), l.permitir("a",20), l.permitir("b",30)]; })()', [true, true, false, true]], ['(() => { const l = new Limitador(1, 1000); return [l.permitir("a",999), l.permitir("a",1000)]; })()', [true, true]], ['new Limitador(0, 1000).permitir("a", 0)', false]],
  ['La clave combina cliente y número de ventana.', 'Al cambiar de ventana la cuenta empieza de cero.'], 'Todo servicio público limita peticiones para que un cliente no tumbe a los demás.');
Y('Partición por clave', 'Particionado', 'b', 'Repartir datos entre servidores', '`particion(clave, n)` devuelve en qué servidor (0 a n-1) va una clave: suma los códigos de sus caracteres (`charCodeAt`) y toma el resto entre n.',
  'function particion(clave, n) { let h = 0; for (const c of clave) h += c.charCodeAt(0); return h % n; }',
  [['particion("a",3)', 1], ['particion("ab",4)', 3], ['particion("",5)', 0], ['particion("usuario-42",8)', 'usuario-42'.split('').reduce((s, ch) => s + ch.charCodeAt(0), 0) % 8]],
  ['La misma clave siempre debe ir al mismo servidor.', '% n deja un número entre 0 y n-1.'], 'Al añadir un servidor, casi todas las claves cambian de sitio: por eso existe el hashing consistente.');
Y('Caché con caducidad', 'Caché', 'i', 'Guardar datos con tiempo de vida', 'Crea `CacheTTL` con `poner(clave, valor, ahora, ttl)` y `obtener(clave, ahora)`, que devuelve el valor si `ahora < momento de guardado + ttl`; si caducó, lo borra y devuelve null.',
  'class CacheTTL { constructor() { this.m = new Map(); } poner(k, v, ahora, ttl) { this.m.set(k, { v, vence: ahora + ttl }); } obtener(k, ahora) { const e = this.m.get(k); if (!e) return null; if (ahora >= e.vence) { this.m.delete(k); return null; } return e.v; } }',
  [['(() => { const c = new CacheTTL(); c.poner("a", 1, 0, 100); return [c.obtener("a", 50), c.obtener("a", 100), c.obtener("a", 50)]; })()', [1, null, null]], ['new CacheTTL().obtener("x", 0)', null]],
  ['Guarda el momento de vencimiento junto al valor.', 'Al leer, comprueba si ya pasó.'], 'Redis y las CDN funcionan así: el TTL decide cuánto tiempo aceptas datos viejos a cambio de velocidad.');
Y('Balanceador de carga', 'Balanceo de carga', 'i', 'Repartir peticiones con menor carga', '`asignar(cargas, peticiones)` recibe la carga actual de cada servidor y una cantidad de peticiones. Asigna cada petición al servidor con menos carga (en empate, el de menor índice) y devuelve las cargas finales.',
  'function asignar(cargas, peticiones) { const c = [...cargas]; for (let i = 0; i < peticiones; i++) { const m = c.indexOf(Math.min(...c)); c[m]++; } return c; }',
  [['asignar([0,0,0],4)', [2, 1, 1]], ['asignar([5,1],3)', [5, 4]], ['asignar([2],0)', [2]]],
  ['indexOf devuelve el primer índice del mínimo.', 'Copia el arreglo antes de modificarlo.'], 'La estrategia de «menos conexiones» reparte mejor que turnarse cuando las peticiones tardan distinto.');

// ───────────────────────── Proceso y equipo
const { x: E, list: e } = exercises('proceso', 'proceso-y-equipo', 'Ingeniería de software', ['Funciones', 'Arreglos']);
E('Versionado semántico', 'Versionado', 'b!', 'Calcular la siguiente versión', '`siguiente(version, cambio)` recibe "MAYOR.MENOR.PARCHE" y "mayor", "menor" o "parche" y devuelve la versión siguiente, reiniciando a 0 lo que queda a la derecha.',
  'function siguiente(v, c) { let [M, m, p] = v.split(".").map(Number); if (c === "mayor") { M++; m = 0; p = 0; } else if (c === "menor") { m++; p = 0; } else p++; return `${M}.${m}.${p}`; }',
  [['siguiente("1.4.2","parche")', '1.4.3'], ['siguiente("1.4.2","menor")', '1.5.0'], ['siguiente("1.4.2","mayor")', '2.0.0'], ['siguiente("0.9.9","menor")', '0.10.0']],
  ['Convierte cada parte a número antes de sumar.', 'Un cambio mayor reinicia menor y parche.'], 'El versionado semántico avisa a quien te usa: un cambio mayor puede romper su código.');
E('Estimación PERT', 'Estimación', 'b', 'Estimar con tres valores', '`pert(optimista, probable, pesimista)` devuelve `(o + 4p + s) / 6` redondeado a 1 decimal.',
  'function pert(o, p, s) { return Math.round(((o + 4 * p + s) / 6) * 10) / 10; }',
  [['pert(2,4,13)', 5.2], ['pert(1,1,1)', 1], ['pert(3,5,13)', 6]],
  ['El valor probable pesa cuatro veces.', 'Redondea multiplicando por 10.'], 'Pedir tres estimaciones obliga a pensar en lo que puede salir mal, no solo en el caso feliz.');
E('Sprints necesarios', 'Scrum', 'i', 'Planificar con la velocidad del equipo', '`sprintsNecesarios(historico, pendientes)` usa la media de los últimos 3 sprints del histórico (o de todos si hay menos) para estimar cuántos sprints, redondeando hacia arriba, faltan para completar los puntos pendientes. Sin histórico lanza un error.',
  'function sprintsNecesarios(h, pend) { if (!h.length) throw new Error("Sin histórico"); const u = h.slice(-3); const vel = u.reduce((a, b) => a + b, 0) / u.length; return Math.ceil(pend / vel); }',
  [['sprintsNecesarios([10,20,30,40],60)', 2], ['sprintsNecesarios([8],20)', 3], ['sprintsNecesarios([10,10],0)', 0], ['sprintsNecesarios([],5)', Error]],
  ['slice(-3) toma los tres últimos.', 'Math.ceil redondea hacia arriba.'], 'La velocidad real del equipo predice mejor que cualquier promesa.');

// ───────────────────────── Código confiable
const { x: Z, list: z } = exercises('confiable', 'codigo-confiable', 'Misión crítica', ['Funciones', 'Manejo de errores']);
Z('Ciclo con límite fijo', 'Límites fijos', 'i!', 'Garantizar que un ciclo termina', '`raizEntera(n)` devuelve la raíz cuadrada entera de n (0 ≤ n ≤ 10⁹) por búsqueda binaria, con un ciclo `for` de como mucho 64 iteraciones. Si n está fuera de rango lanza un error. No uses `while` ni `Math.sqrt`.',
  'function raizEntera(n) { if (!Number.isInteger(n) || n < 0 || n > 1e9) throw new RangeError("Fuera de rango"); let lo = 0, hi = 31623; for (let i = 0; i < 64 && lo < hi; i++) { const m = Math.ceil((lo + hi) / 2); if (m * m <= n) lo = m; else hi = m - 1; } return lo; }',
  [['raizEntera(0)', 0], ['raizEntera(15)', 3], ['raizEntera(16)', 4], ['raizEntera(1000000000)', 31622], ['raizEntera(-1)', Error]],
  ['La regla 2 del Poder de 10: todo ciclo debe tener un límite superior fijo.', 'La raíz de 10⁹ es menor que 31623.'], 'Un ciclo con límite demostrable no puede colgar el sistema de una nave aunque los datos sean extraños.', undefined,
  [{ src: '\\bwhile\\b|Math\\.sqrt', not: true, msg: 'Sin while ni Math.sqrt' }]);
Z('Validar lectura de sensor', 'Programación defensiva', 'i!', 'Desconfiar de toda entrada', '`validarLectura(l)` recibe `{ valor, unidad, t }`. Devuelve `{ ok: true }` o `{ ok: false, error }` con el primer error: "valor no numérico" (si no es un número finito), "unidad desconocida" (si no es "m/s" ni "km/h"), "marca de tiempo inválida" (si t no es un entero positivo) o "fuera de rango" (si la velocidad en m/s supera 340 o es negativa).',
  'function validarLectura(l) { if (typeof l?.valor !== "number" || !Number.isFinite(l.valor)) return { ok: false, error: "valor no numérico" }; if (l.unidad !== "m/s" && l.unidad !== "km/h") return { ok: false, error: "unidad desconocida" }; if (!Number.isInteger(l.t) || l.t <= 0) return { ok: false, error: "marca de tiempo inválida" }; const ms = l.unidad === "km/h" ? l.valor / 3.6 : l.valor; if (ms < 0 || ms > 340) return { ok: false, error: "fuera de rango" }; return { ok: true }; }',
  [['validarLectura({valor:100,unidad:"m/s",t:1})', { ok: true }], ['validarLectura({valor:NaN,unidad:"m/s",t:1})', { ok: false, error: 'valor no numérico' }], ['validarLectura({valor:10,unidad:"mph",t:1})', { ok: false, error: 'unidad desconocida' }], ['validarLectura({valor:10,unidad:"m/s",t:0})', { ok: false, error: 'marca de tiempo inválida' }], ['validarLectura({valor:1300,unidad:"km/h",t:5})', { ok: false, error: 'fuera de rango' }], ['validarLectura(null)', { ok: false, error: 'valor no numérico' }]],
  ['Comprueba en el orden indicado y sal en el primer error.', 'Convierte a m/s antes de comparar el rango.'], 'En 1999 la sonda Mars Climate Orbiter se perdió por mezclar unidades del sistema imperial y métrico. Validar unidades no es opcional.');
Z('Votación triple', 'Redundancia', 'v', 'Tolerar el fallo de un sensor', '`votar(a, b, c, tolerancia)` recibe tres lecturas redundantes. Si al menos dos difieren como mucho en `tolerancia`, devuelve la media de las dos más cercanas entre sí; si no, lanza un error.',
  'function votar(a, b, c, tol) { const pares = [[a, b], [a, c], [b, c]].map(([x, y]) => ({ x, y, d: Math.abs(x - y) })).sort((p, q) => p.d - q.d); const m = pares[0]; if (m.d > tol) throw new Error("Sin mayoría"); return (m.x + m.y) / 2; }',
  [['votar(10,10.2,50,0.5)', 10.1], ['votar(1,100,1,0)', 1], ['votar(1,5,9,1)', Error], ['votar(7,7,7,0)', 7]],
  ['Compara los tres pares posibles.', 'Ordena por diferencia y quédate con el par más cercano.'], 'La redundancia modular triple (TMR) se usa en aviones y naves: un sensor averiado queda en minoría.');
Z('Suma saturada', 'Aserciones', 'b', 'Evitar desbordamientos', '`sumaSaturada(a, b)` suma dos enteros de 16 bits con signo y, si el resultado se sale de [-32768, 32767], devuelve el límite más cercano.',
  'function sumaSaturada(a, b) { return Math.max(-32768, Math.min(32767, a + b)); }',
  [['sumaSaturada(100,200)', 300], ['sumaSaturada(32000,1000)', 32767], ['sumaSaturada(-32000,-1000)', -32768], ['sumaSaturada(0,0)', 0]],
  ['Math.min pone el techo y Math.max el suelo.', 'Un entero de 16 bits con signo va de -32768 a 32767.'], 'El cohete Ariane 5 explotó en 1996 por un desbordamiento al convertir un número de 64 bits a 16 bits. Saturar o validar habría evitado la pérdida.');

// ───────────────────────── Verificación y validación
const { x: V, list: v } = exercises('vyv', 'verificacion-y-validacion', 'Misión crítica', ['Pruebas', 'Arreglos']);
V('Casos límite', 'Casos límite', 'b!', 'Generar los valores de frontera', '`limites(min, max)` devuelve `[min-1, min, min+1, max-1, max, max+1]` sin repetidos, ordenados.',
  'function limites(min, max) { return [...new Set([min - 1, min, min + 1, max - 1, max, max + 1])].sort((a, b) => a - b); }',
  [['limites(1,10)', [0, 1, 2, 9, 10, 11]], ['limites(5,5)', [4, 5, 6]], ['limites(0,1)', [-1, 0, 1, 2]]],
  ['Los errores se esconden en los bordes.', 'Un Set elimina repetidos cuando el rango es pequeño.'], 'El análisis de valores límite encuentra la mayoría de los errores de «uno de más» con muy pocos casos.');
V('Propiedad de ordenamiento', 'Pruebas basadas en propiedades', 'i!', 'Comprobar propiedades en lugar de ejemplos', '`ordenCorrecto(entrada, salida)` devuelve true si salida está ordenada de menor a mayor y contiene exactamente los mismos elementos que entrada (con sus repeticiones).',
  'function ordenCorrecto(a, b) { if (a.length !== b.length) return false; for (let i = 1; i < b.length; i++) if (b[i - 1] > b[i]) return false; const c = new Map(); for (const x of a) c.set(x, (c.get(x) ?? 0) + 1); for (const x of b) { if (!c.get(x)) return false; c.set(x, c.get(x) - 1); } return true; }',
  [['ordenCorrecto([3,1,2],[1,2,3])', true], ['ordenCorrecto([3,1,2],[1,2])', false], ['ordenCorrecto([1,1,2],[1,2,2])', false], ['ordenCorrecto([2,1],[2,1])', false], ['ordenCorrecto([],[])', true]],
  ['Son dos propiedades: orden y mismos elementos.', 'Cuenta las apariciones con un Map.'], 'Con esta función, un generador de listas aleatorias puede probar cualquier algoritmo de ordenamiento con miles de casos.');
V('Tabla de verdad', 'Cobertura MC/DC', 'i', 'Enumerar todas las combinaciones', '`tablaDeVerdad(n)` devuelve todas las combinaciones de n booleanos, empezando por todo false y contando en binario (el último cambia más rápido).',
  'function tablaDeVerdad(n) { return Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, j) => Boolean((i >> (n - 1 - j)) & 1))); }',
  [['tablaDeVerdad(1)', [[false], [true]]], ['tablaDeVerdad(2)', [[false, false], [false, true], [true, false], [true, true]]], ['tablaDeVerdad(0)', [[]]]],
  ['Hay 2^n combinaciones: la fila i es el número i en binario.', 'El bit j se lee con (i >> (n-1-j)) & 1.'], 'La norma aeronáutica DO-178C exige cobertura MC/DC: demostrar que cada condición cambia por sí sola el resultado.');
V('Revisión automática', 'Análisis estático', 'i', 'Escribir una regla de análisis estático', '`revisar(codigo)` devuelve los números de línea (desde 1) que contienen `==` o `!=` sin un tercer `=`. No cuenta `===`, `!==`, `<=` ni `>=`.',
  'function revisar(c) { return c.split("\\n").flatMap((l, i) => (/(^|[^=!<>])[=!]=(?!=)/.test(l) ? [i + 1] : [])); }',
  [['revisar("if (a == b) {}\\nif (a === b) {}\\nx != y")', [1, 3]], ['revisar("a <= b\\nc >= d\\ne !== f")', []], ['revisar("")', []]],
  ['Una expresión regular con lookahead (?!=) evita contar ===.', 'Comprueba también el carácter anterior.'], 'Herramientas como ESLint o los analizadores que usa la industria aeroespacial aplican cientos de reglas así sobre cada cambio.');

// ───────────────────────── Fiabilidad en producción
const { x: O, list: o } = exercises('sre', 'fiabilidad-en-produccion', 'Misión crítica', ['Objetos', 'Arreglos']);
O('Presupuesto de errores', 'SLO y presupuesto de errores', 'b!', 'Calcular cuánto fallo queda permitido', '`presupuesto(slo, total, fallidas)` recibe el objetivo (por ejemplo 99.9), el total de peticiones y las fallidas. Devuelve `{ permitidas, restantes }`: permitidas es el (100 - slo) % del total redondeado hacia abajo, y restantes, permitidas menos fallidas (puede ser negativo). Cuidado: en coma flotante `100 - 99.9` no da exactamente 0.1; redondea ese porcentaje a 6 decimales antes de usarlo.',
  'function presupuesto(slo, total, fallidas) { const pct = Math.round((100 - slo) * 1e6) / 1e6; const permitidas = Math.floor((total * pct) / 100); return { permitidas, restantes: permitidas - fallidas }; }',
  [['presupuesto(99.9,1000000,200)', { permitidas: 1000, restantes: 800 }], ['presupuesto(99,1000,15)', { permitidas: 10, restantes: -5 }], ['presupuesto(100,500,0)', { permitidas: 0, restantes: 0 }]],
  ['Con 99,9 % de éxito se permite fallar el 0,1 %.', 'Cuidado con los decimales: 100 - 99.9 no es exactamente 0.1 en coma flotante.'], 'Si el presupuesto se agota, el equipo para las novedades y dedica el tiempo a fiabilidad. Así se equilibra velocidad y estabilidad.');
O('Percentil 99', 'Observabilidad', 'i', 'Medir la latencia que sufren los peores casos', '`percentil(valores, p)` devuelve el percentil p por el método del rango más cercano: ordena, toma la posición `Math.ceil(p / 100 * n)` (contando desde 1). Con la lista vacía devuelve null.',
  'function percentil(vals, p) { if (!vals.length) return null; const s = [...vals].sort((a, b) => a - b); return s[Math.max(1, Math.ceil((p / 100) * s.length)) - 1]; }',
  [['percentil([1,2,3,4,5,6,7,8,9,10],90)', 9], ['percentil([100,5,30],50)', 30], ['percentil([],99)', null], ['percentil([7],99)', 7]],
  ['Ordena una copia con una función de comparación numérica.', 'La posición empieza en 1, el índice en 0.'], 'La media esconde a los usuarios que esperan 5 segundos; el p99 los muestra.');
O('Cortacircuitos', 'Tolerancia a fallos', 'v!', 'Dejar de llamar a un servicio caído', 'Crea `Cortacircuitos` con `constructor(umbral, esperaMs)`, `permitir(ahora)`, `exito()` y `fallo(ahora)`. Empieza "cerrado". Tras `umbral` fallos seguidos pasa a "abierto" y `permitir` devuelve false hasta que pasen `esperaMs`; entonces pasa a "semiabierto" y permite una prueba. Un éxito lo cierra y reinicia la cuenta; un fallo en semiabierto lo abre de nuevo. La propiedad `estado` indica el estado.',
  'class Cortacircuitos { constructor(u, e) { this.u = u; this.e = e; this.estado = "cerrado"; this.fallos = 0; this.desde = 0; } permitir(ahora) { if (this.estado === "abierto" && ahora - this.desde >= this.e) this.estado = "semiabierto"; return this.estado !== "abierto"; } exito() { this.estado = "cerrado"; this.fallos = 0; } fallo(ahora) { this.fallos++; if (this.estado === "semiabierto" || this.fallos >= this.u) { this.estado = "abierto"; this.desde = ahora; } } }',
  [['(() => { const c = new Cortacircuitos(2, 100); c.fallo(0); c.fallo(1); return [c.estado, c.permitir(50)]; })()', ['abierto', false]], ['(() => { const c = new Cortacircuitos(2, 100); c.fallo(0); c.fallo(1); const p = c.permitir(101); return [p, c.estado]; })()', [true, 'semiabierto']], ['(() => { const c = new Cortacircuitos(1, 10); c.fallo(0); c.permitir(10); c.fallo(10); return [c.estado, c.permitir(15)]; })()', ['abierto', false]], ['(() => { const c = new Cortacircuitos(1, 10); c.fallo(0); c.permitir(10); c.exito(); return [c.estado, c.fallos]; })()', ['cerrado', 0]]],
  ['Es una máquina de tres estados.', 'Guarda cuándo se abrió para saber si ya pasó la espera.'], 'Sin cortacircuitos, un servicio caído arrastra a todos los que lo llaman: cada uno se queda esperando hasta agotar sus recursos.');
O('Vigilante de latidos', 'Incidentes', 'i', 'Detectar nodos caídos', '`caidos(ultimos, ahora, limite)` recibe `{ nodo: últimoLatido }` y devuelve, en orden alfabético, los nodos cuyo último latido es más antiguo que `limite` milisegundos.',
  'function caidos(u, ahora, limite) { return Object.keys(u).filter((n) => ahora - u[n] > limite).sort(); }',
  [['caidos({b:0,a:0,c:950},1000,100)', ['a', 'b']], ['caidos({},5,1)', []], ['caidos({x:900},1000,100)', []]],
  ['Un nodo está caído si ahora - último > límite.', 'Ordena el resultado.'], 'Los latidos (heartbeats) son cómo los sistemas distribuidos y las naves detectan que una parte dejó de responder.');

export const ingenieria = [...f, ...c, ...r, ...w, ...k, ...d, ...t, ...m, ...s, ...n, ...q, ...p, ...y, ...e, ...z, ...v, ...o];
