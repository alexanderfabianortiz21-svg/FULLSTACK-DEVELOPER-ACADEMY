=== fundamentos-de-python
# Tu primer programa en Python | 40 | py-saludo-con-f-string,py-par-o-impar,py-clasificar-temperatura
@objetivos
- Escribir y ejecutar programas en Python
- Entender que la sangría define los bloques
- Usar variables, tipos básicos, f-strings y condicionales
@explica
Python es un lenguaje creado por Guido van Rossum en 1991 con una idea: que el código se lea casi como inglés. Ya sabes programar en JavaScript, así que aquí vas a aprender **otra forma de escribir las mismas ideas**.

Las diferencias que verás en el primer minuto:

- **No hay llaves ni punto y coma.** Un bloque empieza con **dos puntos** `:` y su contenido va **sangrado con 4 espacios**. La sangría no es estética: es la sintaxis.
- **No se declara con let ni const.** Basta con asignar: `edad = 30`.
- `print()` muestra en pantalla, como `console.log()`.
- Los tipos básicos son `int` (enteros), `float` (decimales), `str` (texto), `bool` (`True` y `False`, con mayúscula) y `None` (la ausencia de valor, como `null`).
- Los operadores lógicos son palabras: `and`, `or`, `not`.
- `//` es la división entera y `**` la potencia.

Para mezclar texto y valores se usan las **f-strings**: `f"Hola, {nombre}"`. Las condiciones usan `if`, `elif` (sino si) y `else`.
@sirve
Python es el lenguaje más usado en ciencia de datos, inteligencia artificial, automatización y enseñanza, y es muy común en backend. Saber dos lenguajes te enseña qué es universal y qué es solo sintaxis.
@porque
Al obligar a sangrar, Python hace que todo el código del mundo se vea parecido: lees el de otra persona sin esfuerzo. Por eso lo eligen científicos, analistas e ingenieros que no son programadores de profesión.
@como
Python es interpretado: el intérprete `python` lee tu archivo, lo traduce a un código intermedio (bytecode) y lo ejecuta línea a línea. En la academia tu código corre en Pyodide, el mismo Python compilado a WebAssembly, aislado del servidor.
@diario
Un esquema de apuntes con sangrías: lo que está más adentro pertenece al título de arriba. Nadie necesita llaves para entenderlo.
@codigo python
nombre = "Ana" ## Sin let ni const: se asigna y listo.
edad = 17
if edad >= 18: ## Los dos puntos abren el bloque.
    print(f"{nombre} puede votar") ## La sangría de 4 espacios marca qué hay dentro.
elif edad >= 16:
    print(f"{nombre} podrá votar pronto")
else:
    print("Todavía no")
print(7 // 2, 7 % 2, 2 ** 10) ## División entera, resto y potencia: 3 1 1024
@guiado
Abre el editor libre, elige Python y sigue los pasos.
- Escribe print("Hola") y ejecútalo.
- Guarda tu nombre en una variable y salúdate con una f-string.
- Escribe un if que diga si un número es positivo, negativo o cero usando elif.
- Quita la sangría de una línea dentro del if y lee el error IndentationError.
@solo
Escribe un programa que, dada una nota de 0 a 10, muestre «suspenso», «aprobado», «notable» o «sobresaliente».
@proyecto
Traduce a Python la calculadora de propinas que hiciste en JavaScript y compara cuántas líneas ocupa cada versión.
@errores
- Mezclar tabuladores y espacios :: Configura el editor para insertar 4 espacios al pulsar Tab.
- Olvidar los dos puntos al final del if :: Todo bloque (if, for, def, class) termina su primera línea en dos puntos.
- Escribir true o null :: En Python son True, False y None, con mayúscula.
@terminos
- indentation :: sangría :: Espacios al inicio de la línea que definen los bloques.
- interpreter :: intérprete :: Programa que ejecuta código fuente directamente.
- f-string :: cadena con formato :: Texto que empieza con f e incluye valores entre llaves.
@resumen
- Los bloques se abren con dos puntos y se marcan con sangría.
- Variables sin declarar, f-strings para el texto, if/elif/else para decidir.
- True, False y None van con mayúscula.
@recursos
- Tutorial oficial de Python en español :: https://docs.python.org/es/3/tutorial/
- Guía de estilo PEP 8 :: https://peps.python.org/pep-0008/
@quiz
? ¿Qué define un bloque en Python?
* La sangría después de los dos puntos
- Las llaves
- La palabra end
~ La sangría es parte de la sintaxis.
? ¿Cómo se escribe «sino si» en Python?
* elif
- else if
- elseif
~ elif es la forma abreviada.
? ¿Qué muestra print(7 // 2)?
* 3
- 3.5
- 1
~ // es la división entera.

# Ciclos y funciones en Python | 45 | py-tabla-de-multiplicar,py-digitos-de-un-numero,py-valor-por-defecto
@objetivos
- Recorrer con for y range, y repetir con while
- Definir funciones con def, valores por defecto y argumentos con nombre
- Devolver varios valores a la vez
@explica
El `for` de Python **recorre** cualquier cosa que tenga elementos: una lista, un texto, un rango. No existe el `for (let i = 0; i < n; i++)`; en su lugar se usa `range`:

- `range(5)` produce 0, 1, 2, 3, 4.
- `range(1, 11)` produce del 1 al 10: **el final nunca se incluye**.
- `range(0, 10, 2)` produce 0, 2, 4, 6, 8.

`while` repite mientras una condición sea verdadera, igual que en JavaScript. `break` sale del ciclo y `continue` salta a la siguiente vuelta.

Las funciones se definen con `def nombre(parametros):` y devuelven con `return`. Si no hay `return`, devuelven `None`. Los parámetros pueden tener **valor por defecto** (`def saludar(nombre="mundo")`) y al llamar puedes pasar **argumentos con nombre** (`saludar(nombre="Ana")`), lo que hace las llamadas más legibles.

Una función puede devolver varios valores separados por comas: en realidad devuelve una **tupla**, que se puede desempaquetar: `minimo, maximo = extremos(lista)`.
@sirve
Para repetir tareas y para dar nombre a procedimientos que usarás muchas veces: la base de cualquier script.
@porque
El for de Python elimina los errores de índice más comunes: no hay contador que olvidar incrementar ni condición de fin que escribir mal.
@como
range no crea una lista con todos los números: es un objeto que calcula cada valor cuando se lo piden. Por eso range(1000000000) no ocupa memoria.
@diario
Repartir cartas: «a cada jugador, una carta» es un for; «mientras queden cartas, reparte» es un while.
@codigo python
for i in range(1, 4): ## i vale 1, 2 y 3.
    print(i, i * i)
def extremos(nums): ## def define una función.
    return min(nums), max(nums) ## Devuelve dos valores (una tupla).
menor, mayor = extremos([4, 9, 1]) ## Desempaqueta la tupla.
def potencia(base, exponente=2): ## exponente tiene valor por defecto.
    return base ** exponente
print(potencia(3), potencia(2, exponente=10)) ## 9 1024
@guiado
Practica en el editor libre con Python.
- Muestra los números del 10 al 1 con range(10, 0, -1).
- Escribe un while que divida un número entre 2 hasta que sea menor que 1.
- Define una función area(base, altura=1) y llámala con argumentos con nombre.
- Haz que una función devuelva suma y promedio, y desempaquétalos.
@solo
Escribe una función que reciba una lista de números y devuelva cuántos son positivos, negativos y ceros.
@proyecto
Crea un script que genere la tabla de multiplicar de todos los números del 1 al 10 en formato de cuadrícula alineada.
@errores
- Esperar que range(1, 10) incluya el 10 :: El final no se incluye; usa range(1, 11).
- Olvidar el return :: Sin return la función devuelve None.
- Usar una lista como valor por defecto :: Usa None y crea la lista dentro: los valores por defecto se crean una sola vez.
@terminos
- range :: rango :: Secuencia de enteros calculada bajo demanda.
- keyword argument :: argumento con nombre :: Argumento pasado como nombre=valor.
- tuple unpacking :: desempaquetado :: Asignar los elementos de una tupla a varias variables.
@resumen
- for recorre elementos; range genera números con el final excluido.
- def define funciones; los valores por defecto hacen opcionales los parámetros.
- Devolver varios valores es devolver una tupla.
@recursos
- Control de flujo en el tutorial oficial :: https://docs.python.org/es/3/tutorial/controlflow.html
@quiz
? ¿Qué números produce range(2, 6)?
* 2, 3, 4, 5
- 2, 3, 4, 5, 6
- 3, 4, 5, 6
~ El final no se incluye.
? ¿Qué devuelve una función sin return?
* None
- 0
- Un error
~ None es la ausencia de valor.
? ¿Qué devuelve return a, b?
* Una tupla con los dos valores
- Solo a
- Un error de sintaxis
~ Las comas forman una tupla.

@examen
? ¿Cómo se marca el contenido de un bloque en Python?
* Con sangría después de dos puntos
- Con llaves
- Con paréntesis
~ La sangría es sintaxis.
? ¿Cuál es el valor nulo en Python?
* None
- null
- undefined
~ None, con mayúscula.
? ¿Qué es f"{x} años"?
* Una f-string que inserta el valor de x
- Un error
- Un comentario
~ La f delante activa el formato.
? ¿Qué produce range(0, 10, 3)?
* 0, 3, 6, 9
- 0, 3, 6, 9, 12
- 3, 6, 9
~ El tercer argumento es el paso.
? ¿Cómo se escribe «y» lógico en Python?
* and
- &&
- &
~ Python usa palabras: and, or, not.

=== colecciones-en-python
# Listas, tuplas y cadenas | 45 | pycol-cuadrados-de-pares,pycol-es-palindromo,pycol-unicos-ordenados
@objetivos
- Crear, modificar y recorrer listas
- Diferenciar listas (mutables) y tuplas (inmutables)
- Usar rebanadas y comprensiones de listas
@explica
Una **lista** es una secuencia ordenada y modificable: `nums = [3, 1, 2]`. Los métodos más usados son `append` (añadir al final), `insert`, `pop` (quitar), `remove`, `sort` (ordena la propia lista) y `len(lista)` para el tamaño. `sorted(lista)` devuelve una lista **nueva** ordenada.

Una **tupla** es como una lista que **no se puede modificar**: `punto = (3, 4)`. Se usa para datos que van juntos y no cambian, como coordenadas o los registros de una base de datos.

Las **rebanadas** (*slices*) extraen partes: `lista[inicio:fin:paso]`. `lista[1:3]` toma las posiciones 1 y 2; `lista[-1]` es el último; `lista[::-1]` la invierte. Funcionan igual con texto.

Las **comprensiones de listas** crean listas nuevas en una línea: `[x * 2 for x in nums if x > 0]` se lee «el doble de x, para cada x de nums, si x es positivo». Es el `filter` + `map` de JavaScript.

Los textos (`str`) también son inmutables y tienen métodos útiles: `lower`, `upper`, `strip`, `split`, `join`, `replace`, `startswith`.
@sirve
Casi todos los datos llegan como listas: filas de un archivo, resultados de una consulta, respuestas de una API.
@porque
Las comprensiones expresan la intención («quiero los cuadrados de los pares») en lugar del procedimiento, y Python las ejecuta más rápido que un for con append.
@como
Una lista guarda referencias a objetos en un arreglo que crece cuando hace falta. Por eso acceder por posición es O(1) y añadir al final es casi siempre O(1), pero insertar al principio obliga a mover todos los elementos.
@diario
Una lista es la lista de la compra: puedes tachar y añadir. Una tupla es tu fecha de nacimiento: día, mes y año van juntos y no cambian.
@codigo python
nums = [5, 2, 8, 1]
nums.append(7) ## [5, 2, 8, 1, 7]
print(sorted(nums), nums[-1], nums[1:3]) ## [1, 2, 5, 7, 8] 7 [2, 8]
punto = (3, 4) ## Tupla: no se puede modificar.
x, y = punto ## Desempaquetado.
pares = [n * n for n in nums if n % 2 == 0] ## Comprensión: [4, 64]
print(", ".join(["a", "b", "c"])) ## join une textos: a, b, c
@guiado
En el editor libre con Python:
- Crea una lista de cinco nombres y muéstralos ordenados.
- Muestra los tres primeros con una rebanada.
- Crea con una comprensión la lista de las longitudes de cada nombre.
- Intenta modificar una tupla y lee el TypeError.
@solo
Escribe una comprensión que, de una lista de palabras, deje solo las que empiezan por vocal y en mayúsculas.
@proyecto
Haz un script que lea una lista de temperaturas de la semana y muestre la máxima, la mínima, la media y los días por encima de la media.
@errores
- Esperar que sort devuelva la lista :: sort ordena en el sitio y devuelve None; usa sorted si quieres una lista nueva.
- Modificar una lista mientras la recorres :: Recorre una copia o construye una lista nueva.
- Confundir lista[1:3] con dos elementos desde el 1 hasta el 3 incluido :: El final de una rebanada no se incluye.
@terminos
- list :: lista :: Secuencia ordenada y mutable.
- tuple :: tupla :: Secuencia ordenada e inmutable.
- slice :: rebanada :: Parte de una secuencia indicada con [inicio:fin:paso].
- list comprehension :: comprensión de listas :: Expresión que construye una lista a partir de otra.
@resumen
- Listas para datos que cambian, tuplas para datos que van juntos.
- Las rebanadas sirven para listas y textos; [::-1] invierte.
- Las comprensiones combinan filtrar y transformar.
@recursos
- Estructuras de datos en el tutorial oficial :: https://docs.python.org/es/3/tutorial/datastructures.html
@quiz
? ¿Qué devuelve [1, 2, 3, 4][1:3]?
* [2, 3]
- [1, 2, 3]
- [2, 3, 4]
~ Desde la posición 1 hasta la 3 sin incluirla.
? ¿Qué diferencia una tupla de una lista?
* La tupla no se puede modificar
- La tupla solo guarda números
- La tupla no tiene orden
~ Es inmutable.
? ¿Qué hace "texto"[::-1]?
* Invierte el texto
- Lo copia sin cambios
- Quita el último carácter
~ Un paso de -1 recorre hacia atrás.

# Diccionarios y conjuntos | 45 | pycol-contar-palabras,pycol-invertir-diccionario,pycol-agrupar-por-inicial
@objetivos
- Guardar y consultar datos por clave con diccionarios
- Eliminar repetidos y comparar grupos con conjuntos
- Escoger la colección adecuada para cada problema
@explica
Un **diccionario** (`dict`) asocia claves con valores: `persona = {"nombre": "Ana", "edad": 30}`. Es el equivalente a un objeto de JavaScript o a un `Map`.

- Leer: `persona["nombre"]` (lanza `KeyError` si no existe) o `persona.get("email", "sin email")` (devuelve un valor por defecto).
- Escribir: `persona["email"] = "ana@correo.com"`.
- Comprobar: `"email" in persona`.
- Recorrer: `for clave, valor in persona.items():`.

Desde Python 3.7 los diccionarios **conservan el orden de inserción**.

Un **conjunto** (`set`) guarda valores **sin repetir** y sin orden: `{1, 2, 3}`. Comprobar si algo está dentro es instantáneo, y permite operaciones de teoría de conjuntos: unión `a | b`, intersección `a & b` y diferencia `a - b`.

También hay **comprensiones** de diccionarios y conjuntos: `{p: len(p) for p in palabras}`.
@sirve
Para contar, agrupar, indexar y eliminar duplicados: las cuatro operaciones que más se repiten en programas reales.
@porque
Buscar en una lista obliga a revisar elemento por elemento; un diccionario o un conjunto saltan directamente a la posición gracias a una función hash.
@como
Un diccionario es una tabla hash: aplica una función a la clave que la convierte en un número, y ese número indica en qué casilla guardar el valor. Por eso las claves deben ser inmutables (texto, números, tuplas).
@diario
Un diccionario de verdad: buscas «gato» y vas directo a la G, no lees todas las palabras desde la A.
@codigo python
stock = {"manzana": 3, "pera": 0}
stock["uva"] = 12 ## Añade una clave.
print(stock.get("kiwi", 0)) ## 0: la clave no existe.
for fruta, cantidad in stock.items(): ## Recorre pares clave-valor.
    print(fruta, cantidad)
a, b = {1, 2, 3}, {2, 3, 4}
print(a & b, a | b, a - b) ## {2, 3} {1, 2, 3, 4} {1}
@guiado
En el editor libre con Python:
- Crea un diccionario de tres países con su capital.
- Pide una capital con get y un valor por defecto.
- Cuenta las letras de una palabra en un diccionario.
- Averigua qué alumnos están en dos clases a la vez usando conjuntos.
@solo
Dada una lista de compras con repetidos, muestra cada producto una vez con cuántas veces aparece, ordenados de más a menos.
@proyecto
Construye una agenda de contactos en memoria con funciones para añadir, buscar por nombre, borrar y listar por orden alfabético.
@errores
- Acceder con corchetes a una clave que quizá no existe :: Usa get o comprueba con in.
- Usar una lista como clave :: Las claves deben ser inmutables; usa una tupla.
- Esperar orden en un conjunto :: Los conjuntos no tienen orden; usa sorted para mostrarlos.
@terminos
- dictionary :: diccionario :: Colección de pares clave-valor.
- set :: conjunto :: Colección sin repetidos ni orden.
- hash :: hash :: Número calculado a partir de un valor para localizarlo rápido.
- KeyError :: error de clave :: Se lanza al pedir una clave inexistente.
@resumen
- dict para buscar por clave; get evita el KeyError.
- set para quitar repetidos y comparar grupos.
- Ambos buscan en tiempo constante gracias al hash.
@recursos
- Diccionarios en el tutorial oficial :: https://docs.python.org/es/3/tutorial/datastructures.html#dictionaries
- Módulo collections :: https://docs.python.org/es/3/library/collections.html
@quiz
? ¿Qué devuelve d.get("x", 0) si "x" no existe?
* 0
- None
- Un KeyError
~ El segundo argumento es el valor por defecto.
? ¿Qué colección elimina repetidos automáticamente?
* set
- list
- tuple
~ Un conjunto no admite duplicados.
? ¿Qué calcula {1, 2} & {2, 3}?
* {2}
- {1, 2, 3}
- {1, 3}
~ & es la intersección.

@examen
? ¿Qué método de lista devuelve None porque ordena en el sitio?
* sort
- sorted
- reversed
~ sorted devuelve una lista nueva.
? ¿Cómo se recorren a la vez las claves y valores de un diccionario?
* for k, v in d.items():
- for k, v in d:
- for k, v in d.values():
~ items() da pares.
? ¿Qué hace [x for x in nums if x > 0]?
* Crea una lista con los positivos de nums
- Modifica nums
- Cuenta los positivos
~ Es una comprensión con filtro.
? ¿Por qué las claves de un diccionario deben ser inmutables?
* Porque su hash no puede cambiar
- Por estilo
- Porque Python solo admite texto
~ Si la clave cambiara, su casilla dejaría de ser válida.
? ¿Qué devuelve "a,b,c".split(",")?
* ["a", "b", "c"]
- "abc"
- ("a", "b", "c")
~ split devuelve una lista.

=== python-profesional
# Clases y excepciones en Python | 50 | pypro-cuenta-bancaria,pypro-convertir-con-seguridad,pypro-pila-con-clase
@objetivos
- Definir clases con __init__, atributos y métodos
- Usar métodos especiales y herencia
- Lanzar y capturar excepciones con raise, try, except y finally
@explica
Una **clase** se define con `class Nombre:`. El constructor se llama `__init__` y **todo método recibe `self`** como primer parámetro: es el objeto en sí (como `this` en JavaScript, pero explícito).

Los **métodos especiales** (con doble guion bajo, *dunder*) integran tus clases con el lenguaje: `__str__` define cómo se imprime, `__len__` hace funcionar `len()`, `__eq__` define `==`. Para **heredar**: `class Admin(Usuario):` y `super().__init__(...)` llama al constructor del padre.

Las **dataclasses** ahorran escribir: `@dataclass` sobre una clase con atributos anotados genera `__init__`, `__repr__` y `__eq__`.

Las **excepciones** son la forma de señalar errores:

- `raise ValueError("mensaje")` lanza un error.
- `try:` / `except TipoDeError as e:` lo captura.
- `else:` se ejecuta si no hubo error y `finally:` siempre.

Captura **solo** los errores que sabes manejar. Un `except:` vacío esconde fallos reales, incluso un Ctrl+C.
@sirve
Para modelar entidades con sus reglas (cuentas, pedidos, sensores) y para que los errores se gestionen donde tiene sentido.
@porque
Python sigue la filosofía «es más fácil pedir perdón que permiso» (EAFP): intentar la operación y capturar el error suele ser más claro y seguro que comprobar todo antes.
@como
Cuando ocurre una excepción, Python abandona la función actual y sube por la pila de llamadas buscando un except compatible. Si no lo encuentra, el programa termina mostrando el rastro (traceback) con cada línea por la que pasó.
@diario
Una alarma de incendios: quien detecta el humo no apaga el fuego, solo avisa. Quien tiene el extintor (el except adecuado) se encarga.
@codigo python
class Termometro:
    def __init__(self, celsius): ## Constructor: self es el objeto nuevo.
        if celsius < -273.15:
            raise ValueError("Por debajo del cero absoluto") ## Señala el error.
        self.celsius = celsius
    def __str__(self): ## Así se imprime.
        return f"{self.celsius} °C"
try:
    t = Termometro(-300)
except ValueError as e: ## Captura solo ese tipo.
    print("Lectura inválida:", e)
@guiado
En el editor libre con Python:
- Crea una clase Rectangulo con base, altura y un método area.
- Añade __str__ y muestra un rectángulo con print.
- Haz que el constructor lance ValueError con medidas negativas.
- Captura ese error y muestra un mensaje amable.
@solo
Crea una clase Inventario con métodos para añadir y retirar unidades, que lance un error propio StockInsuficiente cuando no haya suficientes.
@proyecto
Modela una biblioteca con clases Libro, Socio y Prestamo, con reglas: un socio no puede tener más de tres préstamos ni pedir un libro prestado.
@errores
- Olvidar self en los métodos :: Todo método de instancia recibe self como primer parámetro.
- Usar except sin tipo :: Captura la excepción concreta que esperas.
- Lanzar Exception genérica :: Usa ValueError, TypeError o tu propia clase de error.
@terminos
- class :: clase :: Plantilla para crear objetos.
- self :: el propio objeto :: Referencia explícita al objeto en sus métodos.
- exception :: excepción :: Error que interrumpe el flujo normal.
- traceback :: rastro :: Lista de llamadas que llevaron al error.
@resumen
- __init__ construye, self es el objeto, los métodos especiales integran con el lenguaje.
- raise señala, try/except gestiona, finally siempre se ejecuta.
- Captura solo lo que sabes resolver.
@recursos
- Clases en el tutorial oficial :: https://docs.python.org/es/3/tutorial/classes.html
- Errores y excepciones :: https://docs.python.org/es/3/tutorial/errors.html
@quiz
? ¿Qué es self en un método?
* El objeto sobre el que se llama el método
- La clase
- Una palabra reservada opcional
~ Es el equivalente explícito de this.
? ¿Cuándo se ejecuta finally?
* Siempre, haya error o no
- Solo si hay error
- Solo si no hay error
~ Sirve para liberar recursos.
? ¿Qué método especial usa len()?
* __len__
- __size__
- length
~ Los métodos dunder conectan con el lenguaje.

# Módulos, entornos y pruebas | 50 | pypro-generador-de-pares,pypro-validar-tipos
@objetivos
- Organizar código en módulos y paquetes
- Aislar dependencias con entornos virtuales y pip
- Escribir pruebas con pytest y anotar tipos
@explica
Un **módulo** es un archivo `.py`; un **paquete** es una carpeta con módulos. Se importan con `import math` o `from datetime import date`. La biblioteca estándar de Python es enorme: `json`, `csv`, `pathlib`, `datetime`, `collections`, `itertools`, `re`, `unittest`…

Las dependencias externas se instalan con **pip** desde PyPI. Para que cada proyecto tenga sus propias versiones se usa un **entorno virtual**:

`python -m venv .venv` crea el entorno, se activa con `.venv\Scripts\activate` (Windows) o `source .venv/bin/activate` (Linux y macOS), y `pip install requests` instala dentro. Las versiones se anotan en `requirements.txt` o en `pyproject.toml`. Herramientas modernas como **uv** hacen todo esto más rápido.

**pytest** es la herramienta de pruebas más usada: cualquier función que empiece por `test_` y use `assert` es una prueba. `pytest` las encuentra y ejecuta.

Las **anotaciones de tipo** (`def area(r: float) -> float:`) no cambian la ejecución, pero herramientas como **mypy** o el editor detectan errores antes de ejecutar, como TypeScript.

Los **generadores** (`yield`) producen valores de uno en uno, sin construir listas enormes.
@sirve
Para pasar de scripts sueltos a proyectos mantenibles que otra persona puede instalar, probar y ampliar.
@porque
Sin entornos virtuales, dos proyectos que necesitan versiones distintas de la misma librería se rompen entre sí. Sin pruebas, cada cambio es una apuesta.
@como
Al importar, Python busca el módulo en las carpetas de sys.path, ejecuta el archivo una sola vez y guarda el resultado en sys.modules. El bloque if __name__ == "__main__": solo se ejecuta cuando el archivo se lanza directamente, no al importarlo.
@diario
Un entorno virtual es como la caja de herramientas de cada obra: el electricista no se lleva los tubos del fontanero.
@codigo python
from dataclasses import dataclass ## Importa solo lo que necesitas.
@dataclass
class Punto: ## Genera __init__, __repr__ y __eq__.
    x: float
    y: float
def distancia(a: Punto, b: Punto) -> float: ## Anotaciones de tipo.
    return ((a.x - b.x) ** 2 + (a.y - b.y) ** 2) ** 0.5
def test_distancia(): ## pytest ejecuta las funciones test_.
    assert distancia(Punto(0, 0), Punto(3, 4)) == 5
@guiado
En tu computadora, con Python instalado:
- Crea una carpeta y un entorno virtual con python -m venv .venv.
- Actívalo e instala pytest con pip.
- Escribe un módulo calculos.py con una función y un archivo test_calculos.py con dos pruebas.
- Ejecuta pytest y haz fallar una prueba a propósito para leer el informe.
@solo
Anota los tipos de tres funciones que hayas escrito y ejecuta mypy para ver qué detecta.
@proyecto
Convierte un script tuyo en un paquete con pyproject.toml, pruebas con pytest, anotaciones de tipo y un README con las instrucciones de instalación.
@errores
- Instalar paquetes fuera del entorno virtual :: Activa el entorno antes de usar pip.
- Llamar a tu archivo igual que un módulo estándar (json.py) :: Tu archivo ocultará al original; usa otro nombre.
- Creer que las anotaciones validan al ejecutar :: Solo las comprueban herramientas como mypy.
@terminos
- module :: módulo :: Archivo de Python que se puede importar.
- virtual environment :: entorno virtual :: Instalación aislada de dependencias por proyecto.
- type hint :: anotación de tipo :: Indicación del tipo esperado.
- generator :: generador :: Función que produce valores con yield.
@resumen
- Módulos y paquetes organizan; la biblioteca estándar cubre mucho.
- Un entorno virtual por proyecto, dependencias anotadas.
- pytest con assert y anotaciones de tipo comprobadas con mypy.
@recursos
- Entornos virtuales y paquetes :: https://docs.python.org/es/3/tutorial/venv.html
- Documentación de pytest :: https://docs.pytest.org/
- mypy :: https://mypy.readthedocs.io/
@quiz
? ¿Para qué sirve un entorno virtual?
* Para aislar las dependencias de cada proyecto
- Para ejecutar Python más rápido
- Para usar Python sin instalarlo
~ Cada proyecto con sus versiones.
? ¿Qué funciones ejecuta pytest como pruebas?
* Las que empiezan por test_
- Todas las del archivo
- Las que tienen @test
~ Es su convención.
? ¿Qué hacen las anotaciones de tipo al ejecutar?
* Nada; las usan herramientas como mypy
- Lanzan error si el tipo no coincide
- Convierten los valores
~ Son información, no validación.

@examen
? ¿Cuál es el primer parámetro de un método de instancia?
* self
- this
- cls siempre
~ self es el objeto.
? ¿Qué es mejor capturar?
* La excepción concreta que sabes resolver
- Todas con except vacío
- Ninguna
~ Un except vacío esconde fallos.
? ¿Qué instala pip?
* Paquetes de PyPI
- Python
- Extensiones del editor
~ PyPI es el registro de paquetes.
? ¿Qué genera @dataclass?
* __init__, __repr__ y __eq__
- Una tabla en la base de datos
- Pruebas automáticas
~ Ahorra código repetitivo.
? ¿Qué hace yield en una función?
* La convierte en un generador que entrega valores de uno en uno
- Termina la función
- Lanza un error
~ Pausa y entrega un valor.

=== python-en-el-mundo-real
# Archivos, datos y automatización | 50 | pyreal-leer-csv,pyreal-total-de-un-pedido-json,pyreal-renombrar-archivos
@objetivos
- Leer y escribir archivos con with y pathlib
- Procesar CSV y JSON con la biblioteca estándar
- Diseñar scripts de automatización seguros
@explica
Para abrir archivos se usa `with open("datos.txt", encoding="utf-8") as f:`. El bloque `with` **cierra el archivo** al terminar, incluso si hay un error. El modo `"w"` escribe (borrando lo anterior) y `"a"` añade al final.

`pathlib` maneja rutas sin preocuparse de si el sistema usa `/` o `\`: `Path("fotos") / "viaje.jpg"`, `ruta.exists()`, `ruta.glob("*.csv")`, `ruta.read_text()`.

- **CSV**: `csv.DictReader` lee cada fila como un diccionario usando la cabecera; `csv.DictWriter` escribe.
- **JSON**: `json.load(f)` y `json.dump(datos, f)` leen y escriben archivos; `json.loads` y `json.dumps` trabajan con texto.

Para **automatizar** (renombrar fotos, generar informes, mover descargas), separa siempre dos fases: primero **calcula** qué vas a hacer (una función pura que puedes probar), después **actúa**. Añade un modo de prueba (*dry run*) que muestre los cambios sin hacerlos. La librería `requests` o `httpx` hace peticiones HTTP, y `schedule` o el programador de tareas del sistema ejecutan tu script cada día.
@sirve
Python es el lenguaje favorito para automatizar tareas repetitivas de oficina, de servidores y de análisis de datos.
@porque
Un script que renombra 3000 archivos mal hechos no se puede deshacer. Separar el cálculo de la acción te deja revisar antes de tocar nada.
@como
open devuelve un objeto archivo que lee del disco por bloques; el with llama a su método __exit__, que cierra el archivo y libera el recurso del sistema operativo.
@diario
Antes de mudarte haces una lista de qué va en cada caja (calcular) y luego empaquetas (actuar). Si la lista está mal, la corriges sin haber roto nada.
@codigo python
import csv, json
from pathlib import Path
ruta = Path("ventas.csv")
with ruta.open(encoding="utf-8") as f: ## with cierra el archivo al terminar.
    filas = list(csv.DictReader(f)) ## Cada fila es un diccionario.
total = sum(float(fila["importe"]) for fila in filas)
resumen = {"filas": len(filas), "total": round(total, 2)}
Path("resumen.json").write_text(json.dumps(resumen, indent=2)) ## Guarda JSON legible.
@guiado
En tu computadora, con Python instalado:
- Crea un CSV con tres columnas y cinco filas en un editor de texto.
- Léelo con DictReader y muestra la suma de una columna numérica.
- Guarda un resumen en JSON con json.dump.
- Escribe una función que calcule los nombres nuevos de unos archivos y muéstralos sin renombrar nada.
@solo
Escribe un script que organice tu carpeta de descargas por tipo de archivo, con un modo de prueba que solo muestre lo que haría.
@proyecto
Crea un informe automático: un script que lea un CSV de gastos, agrupe por categoría y mes y genere un JSON y un HTML con tablas, listo para ejecutarse cada semana.
@errores
- Abrir archivos sin encoding :: Indica encoding="utf-8" para que las tildes no se rompan.
- Construir rutas sumando textos con barras :: Usa pathlib y el operador /.
- Automatizar sin modo de prueba :: Calcula y muestra los cambios antes de aplicarlos.
@terminos
- context manager :: gestor de contexto :: Objeto usado con with que libera recursos al salir.
- path :: ruta :: Ubicación de un archivo o carpeta.
- dry run :: ejecución de prueba :: Mostrar lo que se haría sin hacerlo.
@resumen
- with open cierra siempre; pathlib maneja rutas.
- csv y json vienen en la biblioteca estándar.
- Automatiza separando calcular de actuar.
@recursos
- pathlib :: https://docs.python.org/es/3/library/pathlib.html
- csv :: https://docs.python.org/es/3/library/csv.html
- Automate the Boring Stuff (en inglés) :: https://automatetheboringstuff.com/
@quiz
? ¿Qué garantiza with open(...)?
* Que el archivo se cierre al salir del bloque
- Que el archivo exista
- Que se lea más rápido
~ Libera el recurso aunque haya errores.
? ¿Qué devuelve cada fila de csv.DictReader?
* Un diccionario con las columnas de la cabecera
- Una lista de números
- Un texto
~ Usa la primera fila como claves.
? ¿Por qué separar calcular de actuar en una automatización?
* Para revisar y probar antes de hacer cambios irreversibles
- Porque Python lo exige
- Para que sea más corto
~ Lo calculado se puede verificar.

# APIs y análisis de datos con Python | 55 | pyreal-validar-peticion,pyreal-media-movil
@objetivos
- Construir una API con FastAPI y validación con Pydantic
- Analizar datos tabulares con pandas
- Elegir Python o JavaScript según el problema
@explica
**FastAPI** crea APIs a partir de funciones con anotaciones de tipo. Declaras qué recibe cada ruta con un modelo de **Pydantic** y FastAPI valida automáticamente: si falta un campo o el tipo es otro, responde **422** con los detalles. Además genera la documentación OpenAPI interactiva en `/docs`. Se ejecuta con el servidor **uvicorn**.

**pandas** es la herramienta estándar para datos en tablas. Un **DataFrame** es una tabla con columnas con nombre:

- `pd.read_csv("ventas.csv")` carga un archivo.
- `df[df["importe"] > 100]` filtra filas.
- `df.groupby("ciudad")["importe"].sum()` agrupa y suma, como un GROUP BY de SQL.
- `df["importe"].rolling(7).mean()` calcula una media móvil de 7 días.

Para gráficos se usa **matplotlib**, y para ciencia y aprendizaje automático, **NumPy**, **scikit-learn** y **PyTorch**. **Jupyter** permite combinar código, resultados y texto en cuadernos.

¿Python o JavaScript? En la web y las interfaces manda JavaScript. En datos, IA, automatización y ciencia manda Python. Un desarrollador completo usa ambos.
@sirve
Para crear servicios de IA y datos, y para responder preguntas de negocio con los datos que ya tienes.
@porque
FastAPI aprovecha los tipos para validar, documentar y autocompletar a la vez: escribes la información una vez y la usas tres veces.
@como
pandas guarda cada columna como un arreglo de NumPy: los datos del mismo tipo están contiguos en memoria y las operaciones se ejecutan en C sobre toda la columna a la vez, muchísimo más rápido que un for de Python.
@diario
Una hoja de cálculo con superpoderes: pandas hace lo mismo que filtros, tablas dinámicas y fórmulas, pero repetible y con millones de filas.
@codigo python
from fastapi import FastAPI
from pydantic import BaseModel, Field
app = FastAPI()
class Registro(BaseModel): ## El modelo define y valida la entrada.
    email: str
    edad: int = Field(ge=13, le=120) ## Entre 13 y 120.
@app.post("/registro") ## Ruta POST.
def registrar(datos: Registro): ## Si no valida, FastAPI responde 422.
    return {"ok": True, "email": datos.email}
@guiado
En tu computadora, en un entorno virtual:
- Instala fastapi y uvicorn con pip.
- Crea la API del ejemplo en main.py y ejecútala con uvicorn main:app --reload.
- Abre /docs y prueba la ruta con una edad válida y otra de 200.
- Instala pandas y calcula la suma de una columna de un CSV agrupando por otra.
@solo
Con pandas, carga un CSV público (por ejemplo, de datos abiertos de tu ciudad) y responde tres preguntas con groupby, filtros y ordenación.
@proyecto
Construye una API de estadísticas con FastAPI que reciba un CSV, lo analice con pandas y devuelva totales, medias móviles y los cinco valores más altos, con pruebas en pytest.
@errores
- Validar a mano lo que Pydantic ya valida :: Declara las reglas en el modelo.
- Recorrer un DataFrame con for :: Usa operaciones vectorizadas sobre columnas.
- Mezclar análisis y presentación en el mismo bloque :: Separa la carga, el cálculo y el gráfico.
@terminos
- DataFrame :: tabla de datos :: Estructura de pandas con filas y columnas con nombre.
- validation :: validación :: Comprobar que los datos cumplen las reglas.
- vectorized operation :: operación vectorizada :: Cálculo aplicado a una columna entera de una vez.
- notebook :: cuaderno :: Documento de Jupyter con código y resultados.
@resumen
- FastAPI + Pydantic: APIs validadas y documentadas a partir de tipos.
- pandas: filtrar, agrupar y calcular sobre tablas, sin ciclos.
- JavaScript para la web, Python para datos e IA; mejor saber ambos.
@recursos
- Documentación de FastAPI en español :: https://fastapi.tiangolo.com/es/
- Guía de pandas para empezar :: https://pandas.pydata.org/docs/getting_started/index.html
@quiz
? ¿Qué responde FastAPI si el cuerpo no cumple el modelo?
* 422 con los detalles del error
- 500
- 200 con datos vacíos
~ La validación es automática.
? ¿Qué hace df.groupby("ciudad")["importe"].sum()?
* Suma el importe por cada ciudad
- Ordena por ciudad
- Borra las ciudades repetidas
~ Equivale a GROUP BY.
? ¿Por qué no recorrer un DataFrame con for?
* Las operaciones vectorizadas son mucho más rápidas
- Porque da error
- Porque pierde datos
~ Se ejecutan en C sobre columnas enteras.

@examen
? ¿Qué módulo de la biblioteca estándar lee CSV?
* csv
- pandas
- io
~ csv viene incluido.
? ¿Qué hace json.loads?
* Convierte texto JSON en objetos de Python
- Guarda un archivo
- Descarga un JSON
~ loads lee de un texto.
? ¿Qué librería valida los modelos en FastAPI?
* Pydantic
- pandas
- pytest
~ FastAPI se apoya en Pydantic.
? ¿Qué es un DataFrame?
* Una tabla de pandas con columnas con nombre
- Un tipo de gráfico
- Un archivo CSV
~ Es la estructura central de pandas.
? ¿Qué maneja pathlib?
* Rutas de archivos y carpetas
- Peticiones HTTP
- Fechas
~ Path representa rutas.
