=== complejidad-algoritmica
# Notación Big O | 45 | big-o-clasificar-complejidad,big-o-duplicados-en-tiempo-lineal
@objetivos
- Medir el coste de un algoritmo en función del tamaño de la entrada
- Reconocer O(1), O(log n), O(n), O(n log n), O(n²) y O(2ⁿ)
- Calcular la complejidad de un fragmento de código
@explica
Dos programas pueden dar el mismo resultado y uno tardar un segundo y el otro tres días. La **notación Big O** describe **cómo crece** el trabajo cuando crece la entrada `n`, ignorando constantes y detalles de la máquina.

Las complejidades que verás una y otra vez, de mejor a peor:

- **O(1)**, constante: acceder a `arr[5]`, leer de un `Map`.
- **O(log n)**, logarítmica: la búsqueda binaria; cada paso descarta la mitad.
- **O(n)**, lineal: recorrer una lista una vez.
- **O(n log n)**: los buenos algoritmos de ordenamiento.
- **O(n²)**, cuadrática: dos ciclos anidados que comparan todos los pares.
- **O(2ⁿ)**, exponencial: probar todos los subconjuntos.

Reglas para calcularla: los pasos en secuencia **se suman** y se queda el mayor (O(n) + O(n²) = O(n²)); los ciclos anidados **se multiplican**; las constantes se ignoran (O(3n) = O(n)).

Con n = 1 000 000, un algoritmo O(n log n) hace unos 20 millones de pasos; uno O(n²), un billón. Es la diferencia entre un instante y horas.
@sirve
Para elegir algoritmos antes de que el sistema crezca y para hablar de rendimiento con precisión en entrevistas y revisiones de código.
@porque
El hardware mejora un poco cada año; un algoritmo mejor puede ser millones de veces más rápido. Ninguna máquina salva un O(2ⁿ) con n = 100.
@como
Big O describe el límite superior del crecimiento. Para analizar, cuenta cuántas veces se ejecuta la operación más repetida según n, y quédate con el término dominante.
@diario
Buscar un nombre en una guía telefónica abriéndola por la mitad (log n) frente a leerla página por página (n). Con 1000 páginas: 10 pasos frente a 1000.
@codigo js
const primero = (arr) => arr[0]; ## O(1): no depende del tamaño.
function suma(arr) { let s = 0; for (const x of arr) s += x; return s; } ## O(n): una vuelta por elemento.
function hayPar(arr) { ## O(n²): compara todos los pares.
  for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) if (arr[i] === arr[j]) return true;
  return false;
}
@guiado
Analiza en papel estas situaciones antes de mirar la solución.
- ¿Cuál es la complejidad de imprimir todos los pares (i, j) de una lista?
- ¿Y de buscar un elemento en una lista ordenada partiéndola por la mitad?
- ¿Y de un for que recorre la lista y dentro llama a indexOf?
- Escribe la versión O(n) de hayPar usando un Set.
@solo
Calcula la complejidad de tres funciones de tus proyectos anteriores y busca una que se pueda mejorar.
@proyecto
Mide con performance.now() cuánto tardan la versión O(n²) y la O(n) de detectar duplicados con 1000, 10 000 y 100 000 elementos, y dibuja la tabla de resultados.
@errores
- Creer que una línea es O(1) :: includes, indexOf, slice y sort recorren datos: cuentan.
- Sumar complejidades de ciclos anidados :: Los anidados se multiplican.
- Optimizar sin medir :: Mide primero; optimiza lo que de verdad es lento.
@terminos
- Big O notation :: notación O grande :: Forma de expresar cómo crece el coste de un algoritmo.
- time complexity :: complejidad temporal :: Cuántos pasos necesita según la entrada.
- space complexity :: complejidad espacial :: Cuánta memoria necesita según la entrada.
@resumen
- Big O mide el crecimiento, no los segundos.
- Secuencia: se queda el mayor; anidados: se multiplican.
- O(log n) y O(n) escalan; O(n²) y O(2ⁿ) no.
@recursos
- Big-O Cheat Sheet (en inglés) :: https://www.bigocheatsheet.com/
@quiz
? ¿Qué complejidad tienen dos ciclos anidados sobre la misma lista?
* O(n²)
- O(2n)
- O(n)
~ Los anidados se multiplican.
? ¿Cuál escala mejor con n grande?
* O(log n)
- O(n)
- O(n log n)
~ Crece muy despacio.
? ¿A qué se simplifica O(3n + 10)?
* O(n)
- O(3n)
- O(n + 10)
~ Las constantes se ignoran.

# Tiempo, memoria y compromisos | 45 | big-o-par-que-suma,big-o-sumas-de-rangos
@objetivos
- Cambiar memoria por tiempo con estructuras auxiliares
- Distinguir mejor caso, peor caso y caso promedio
- Entender el coste amortizado
@explica
Casi toda optimización es un **compromiso**. El más común: **gastar memoria para ganar tiempo**. Guardar lo ya visto en un `Set` o un `Map` convierte búsquedas O(n) en O(1). Precalcular sumas acumuladas convierte cada consulta de rango en O(1).

Un algoritmo no siempre tarda lo mismo:

- **Mejor caso**: la entrada más favorable (el elemento buscado está el primero).
- **Peor caso**: la más desfavorable. Es el que se garantiza y el que importa en sistemas críticos.
- **Caso promedio**: lo esperado con entradas típicas. Quicksort es O(n log n) en promedio pero O(n²) en el peor caso.

El **coste amortizado** reparte operaciones caras poco frecuentes entre muchas baratas. `push` en un arreglo a veces tiene que copiarlo entero para crecer, pero como duplica su capacidad cada vez, el coste medio por `push` sigue siendo O(1).

También cuenta la **memoria**: un algoritmo O(n) en tiempo que necesita O(n²) en memoria puede ser inviable.
@sirve
Para decidir con criterio: no siempre la opción más rápida es la mejor si consume toda la memoria o complica el código.
@porque
Los recursos son finitos. Un sistema embebido en un satélite tiene kilobytes; un servidor tiene gigabytes pero sirve a millones de usuarios.
@como
Una tabla hash calcula la posición de cada clave con una función: en promedio lee una sola casilla. Ese promedio depende de que la función reparta bien; en el peor caso, muchas claves chocan y vuelve a O(n).
@diario
Apuntar los teléfonos que más usas en un papel junto al teléfono: ocupas un papel (memoria) y ya no tienes que buscar en la agenda (tiempo).
@codigo js
function parQueSuma(nums, objetivo) {
  const visto = new Map(); ## Memoria O(n) para ganar tiempo.
  for (let i = 0; i < nums.length; i++) {
    const falta = objetivo - nums[i];
    if (visto.has(falta)) return [visto.get(falta), i]; ## Búsqueda O(1).
    visto.set(nums[i], i);
  }
  return null; ## Total: O(n) en vez de O(n²).
}
@guiado
Compara dos versiones de la suma de rangos.
- Escribe una función que sume de i a j recorriendo el arreglo cada vez.
- Escribe la versión con sumas acumuladas precalculadas.
- Calcula cuántas operaciones hace cada una con 1000 consultas sobre 1000 elementos.
- Explica qué memoria extra usa la segunda.
@solo
Busca un algoritmo con buen caso promedio pero mal peor caso y explica qué entrada lo provoca.
@proyecto
Implementa un autocompletado de palabras con tres estrategias (búsqueda lineal, lista ordenada con búsqueda binaria y árbol de prefijos) y compara tiempo y memoria.
@errores
- Optimizar el mejor caso :: Diseña pensando en el peor caso.
- Ignorar la memoria :: Calcula también la complejidad espacial.
- Precalcular datos que cambian a menudo :: Si los datos cambian más de lo que se consultan, el precálculo no compensa.
@terminos
- trade-off :: compromiso :: Ganar en algo a cambio de ceder en otra cosa.
- worst case :: peor caso :: Entrada que más trabajo exige.
- amortized cost :: coste amortizado :: Coste medio por operación en una secuencia larga.
- prefix sum :: suma acumulada :: Suma de todos los elementos hasta una posición.
@resumen
- Memoria a cambio de tiempo: Set, Map y precálculo.
- Garantiza el peor caso; conoce el promedio.
- El coste amortizado explica por qué push es O(1).
@recursos
- Introducción a los algoritmos de Khan Academy :: https://es.khanacademy.org/computing/computer-science/algorithms
@quiz
? ¿Qué se gana al guardar lo visto en un Map?
* Búsquedas en tiempo constante a cambio de memoria
- Menos memoria
- Orden automático
~ Es el compromiso clásico.
? ¿Qué caso se usa para garantizar tiempos?
* El peor caso
- El mejor caso
- El primero que se prueba
~ El peor caso es la garantía.
? ¿Por qué push es O(1) amortizado?
* Porque al crecer duplica su capacidad y las copias son poco frecuentes
- Porque nunca copia
- Porque usa una lista enlazada
~ Las copias caras se reparten.

@examen
? ¿Qué complejidad tiene la búsqueda binaria?
* O(log n)
- O(n)
- O(1)
~ Descarta la mitad en cada paso.
? ¿Qué complejidad tiene recorrer una lista una vez?
* O(n)
- O(n²)
- O(log n)
~ Un paso por elemento.
? ¿Cuál es la complejidad de un buen ordenamiento por comparación?
* O(n log n)
- O(n)
- O(n²)
~ Es el límite para ordenar comparando.
? ¿Cómo se pasa de O(n²) a O(n) al detectar duplicados?
* Usando un Set de los valores vistos
- Ordenando dos veces
- Recorriendo hacia atrás
~ Cada comprobación pasa a ser O(1).
? ¿Qué mide la complejidad espacial?
* La memoria que necesita el algoritmo
- El tamaño del código
- El espacio en disco del programa
~ Memoria según la entrada.

=== estructuras-de-datos
# Pilas, colas y listas enlazadas | 50 | estructuras-parentesis-balanceados,estructuras-cola-con-dos-pilas,estructuras-invertir-lista-enlazada
@objetivos
- Usar pilas (LIFO) y colas (FIFO)
- Implementar una lista enlazada y entender sus ventajas
- Elegir la estructura según las operaciones que más se repiten
@explica
Una **estructura de datos** es una forma de organizar información para que ciertas operaciones sean rápidas. No existe la mejor: existe la adecuada para lo que vas a hacer.

- **Pila** (*stack*, LIFO: el último en entrar es el primero en salir): `push` y `pop` por el mismo extremo. Sirve para deshacer, para la pila de llamadas de funciones y para emparejar paréntesis.
- **Cola** (*queue*, FIFO: el primero en entrar es el primero en salir): se añade por un extremo y se saca por el otro. Sirve para tareas pendientes, impresoras, mensajes y recorridos en anchura.
- **Lista enlazada**: cada nodo guarda un valor y una referencia al siguiente. Insertar o quitar al principio es O(1), pero acceder a la posición k es O(k) porque hay que recorrer.

En JavaScript, `shift()` en un arreglo es O(n) porque mueve todos los elementos: para colas grandes conviene una cola real (dos pilas, un búfer circular o una lista enlazada).
@sirve
Para que tu programa haga rápido justo lo que más necesita: deshacer, atender en orden, insertar sin mover datos.
@porque
Elegir mal la estructura es la causa más común de programas lentos que «funcionan»: el algoritmo es correcto pero cada operación cuesta O(n).
@como
Un arreglo guarda sus elementos contiguos en memoria: leer por índice es una suma de direcciones. Una lista enlazada los guarda dispersos, unidos por punteros: insertar es cambiar dos punteros, pero recorrer obliga a saltar de nodo en nodo.
@diario
Una pila de platos (coges el de arriba), la fila del banco (atienden al primero) y un tren (cada vagón se engancha al siguiente).
@codigo js
const pila = []; pila.push(1); pila.push(2); pila.pop(); ## Devuelve 2: el último.
const nodo3 = { valor: 3, siguiente: null };
const lista = { valor: 1, siguiente: { valor: 2, siguiente: nodo3 } }; ## 1 → 2 → 3
for (let n = lista; n; n = n.siguiente) console.log(n.valor); ## Recorrido O(n).
const nuevo = { valor: 0, siguiente: lista }; ## Insertar al principio: O(1).
@guiado
En el editor libre con JavaScript:
- Simula el botón deshacer de un editor con una pila de cambios.
- Simula la fila de una panadería con una cola y atiende a tres clientes.
- Crea una lista enlazada de cuatro nodos y escribe una función que la recorra.
- Inserta un nodo en medio cambiando solo dos referencias.
@solo
Implementa una pila con un método extra minimo() que devuelva el menor elemento en O(1).
@proyecto
Construye un editor de texto mínimo en el navegador con deshacer y rehacer ilimitados usando dos pilas.
@errores
- Usar shift en colas enormes :: Usa dos pilas o un índice de inicio.
- Perder la referencia al siguiente al modificar una lista :: Guárdala en una variable antes de cambiar punteros.
- Desapilar sin comprobar si está vacía :: Comprueba la longitud o devuelve un valor especial.
@terminos
- stack :: pila :: Estructura LIFO.
- queue :: cola :: Estructura FIFO.
- linked list :: lista enlazada :: Nodos unidos por referencias.
- pointer :: puntero :: Referencia a la posición de otro dato.
@resumen
- Pila para lo último, cola para lo primero.
- La lista enlazada inserta en O(1) pero accede en O(n).
- Elige por las operaciones más frecuentes.
@recursos
- Visualizaciones de estructuras de datos (VisuAlgo) :: https://visualgo.net/es
@quiz
? ¿Qué estructura usa el botón deshacer?
* Una pila
- Una cola
- Un conjunto
~ Se deshace lo último que se hizo.
? ¿Cuánto cuesta acceder al elemento k de una lista enlazada?
* O(k): hay que recorrer desde el principio
- O(1)
- O(log k)
~ No hay acceso directo por índice.
? ¿Qué orden sigue una cola?
* El primero en entrar es el primero en salir
- El último en entrar es el primero en salir
- Por prioridad siempre
~ FIFO.

# Tablas hash, árboles y grafos | 55 | estructuras-cache-lru,estructuras-recorrido-en-orden,estructuras-distancias-en-un-grafo
@objetivos
- Entender cómo funciona una tabla hash
- Recorrer árboles binarios y usar árboles de búsqueda y montículos
- Representar grafos y recorrerlos en anchura y profundidad
@explica
Una **tabla hash** (`Map`, `Set`, `dict`) convierte cada clave en un número con una **función hash** y lo usa como posición. Buscar, insertar y borrar cuestan O(1) en promedio. Cuando dos claves caen en la misma casilla hay una **colisión**, que se resuelve encadenando o buscando otra casilla.

Un **árbol** es una jerarquía: un nodo raíz con hijos, que a su vez tienen hijos. El DOM, los sistemas de archivos y los menús son árboles. En un **árbol binario de búsqueda** (BST) todo lo de la izquierda es menor y lo de la derecha mayor: buscar es O(log n) si está equilibrado. Se recorre en **preorden**, **inorden** (sale ordenado) o **postorden**.

Un **montículo** (*heap*) es un árbol que siempre tiene el mínimo (o el máximo) arriba: sacar el menor es O(log n). Es la base de las **colas de prioridad**.

Un **grafo** son **nodos** unidos por **aristas**, que pueden tener dirección y peso: redes sociales, mapas, dependencias. Se representa con una **lista de adyacencia** (`{ a: ["b", "c"] }`). Se recorre con **BFS** (en anchura, con una cola: encuentra el camino más corto sin pesos) o **DFS** (en profundidad, con una pila o recursión: detecta ciclos y explora todo). Con pesos, el camino más corto se calcula con **Dijkstra**.
@sirve
Para modelar relaciones reales y responder rápido: quién es amigo de quién, qué ruta es más corta, qué tarea va primero.
@porque
Las bases de datos indexan con árboles B, los navegadores construyen árboles DOM, los GPS usan grafos y las cachés usan tablas hash. Son las estructuras que sostienen el software moderno.
@como
Un BST desequilibrado degenera en una lista (insertar datos ya ordenados lo provoca). Los árboles AVL y rojo-negro se reequilibran solos con rotaciones para garantizar O(log n).
@diario
El árbol genealógico de tu familia es un árbol; el mapa del metro, con estaciones y líneas, es un grafo.
@codigo js
const arbol = { v: 5, izq: { v: 2, izq: null, der: null }, der: { v: 8, izq: null, der: null } };
const enOrden = (a) => a ? [...enOrden(a.izq), a.v, ...enOrden(a.der)] : []; ## [2, 5, 8]
const grafo = { casa: ["parque", "tienda"], parque: ["escuela"], tienda: ["escuela"], escuela: [] };
function bfs(g, inicio) { ## Recorre por niveles con una cola.
  const visto = new Set([inicio]), cola = [inicio];
  while (cola.length) { const n = cola.shift(); for (const v of g[n]) if (!visto.has(v)) { visto.add(v); cola.push(v); } }
  return [...visto]; ## Orden en anchura.
}
@guiado
En el editor libre con JavaScript:
- Construye un árbol binario de búsqueda insertando 5, 3, 8, 1 y 4.
- Escribe los tres recorridos y compara el orden.
- Representa como grafo cinco ciudades y sus carreteras.
- Recorre el grafo con BFS y con DFS y compara el orden de visita.
@solo
Implementa la búsqueda de un valor en un BST de forma recursiva e iterativa.
@proyecto
Crea un buscador de rutas sobre el mapa de transporte de tu ciudad: dado un origen y un destino, muestra el recorrido con menos transbordos usando BFS.
@errores
- Recorrer un grafo sin marcar los visitados :: Un ciclo te dejará en un bucle infinito.
- Suponer que un BST siempre es O(log n) :: Solo si está equilibrado.
- Usar objetos como claves de un objeto :: Se convierten en texto; usa Map.
@terminos
- hash table :: tabla hash :: Estructura que ubica valores por el hash de su clave.
- binary search tree :: árbol binario de búsqueda :: Árbol ordenado de izquierda a derecha.
- heap :: montículo :: Árbol con el mínimo o máximo siempre en la raíz.
- graph :: grafo :: Nodos unidos por aristas.
- breadth-first search :: búsqueda en anchura :: Recorrido por niveles.
@resumen
- Hash: O(1) promedio para buscar por clave.
- Árboles para jerarquías y búsquedas ordenadas; montículos para prioridades.
- Grafos para relaciones; BFS para el camino más corto sin pesos.
@recursos
- VisuAlgo: árboles, montículos y grafos :: https://visualgo.net/es
- Algoritmo de Dijkstra explicado :: https://es.wikipedia.org/wiki/Algoritmo_de_Dijkstra
@quiz
? ¿Qué recorrido de un BST devuelve los valores ordenados?
* Inorden
- Preorden
- Postorden
~ Izquierda, nodo, derecha.
? ¿Qué estructura usa BFS?
* Una cola
- Una pila
- Un montículo
~ Procesa por niveles.
? ¿Qué es una colisión en una tabla hash?
* Dos claves que caen en la misma casilla
- Un error de memoria
- Una clave repetida
~ Se resuelve encadenando o buscando otra casilla.

@examen
? ¿Qué estructura es LIFO?
* La pila
- La cola
- El grafo
~ Último en entrar, primero en salir.
? ¿Qué estructura implementa una cola de prioridad eficiente?
* El montículo
- La lista enlazada
- La pila
~ Saca el mínimo en O(log n).
? ¿Qué algoritmo encuentra el camino más corto en un grafo sin pesos?
* BFS
- DFS
- Ordenamiento por mezcla
~ Explora por niveles de distancia.
? ¿Cuánto cuesta en promedio buscar en un Map?
* O(1)
- O(n)
- O(log n)
~ Es una tabla hash.
? ¿Qué hace falta para recorrer un grafo con ciclos sin bucles infinitos?
* Marcar los nodos visitados
- Ordenarlo antes
- Usar recursión
~ Evita volver a nodos ya vistos.

=== tecnicas-algoritmicas
# Búsqueda, ordenamiento y divide y vencerás | 55 | tecnicas-busqueda-binaria,tecnicas-ordenamiento-por-mezcla,tecnicas-reuniones-solapadas
@objetivos
- Implementar la búsqueda binaria sin errores de límites
- Entender merge sort, quicksort y cuándo usar cada uno
- Aplicar divide y vencerás y estrategias voraces
@explica
La **búsqueda binaria** funciona sobre datos **ordenados**: mira el centro, y si lo buscado es mayor descarta la mitad izquierda, si es menor la derecha. Es O(log n). Es famosa por sus errores de límites: escribe con cuidado `izq <= der` y `medio ± 1`.

Ordenar es la operación más estudiada de la informática:

- **Merge sort** (ordenamiento por mezcla): divide la lista en dos mitades, ordena cada una y las mezcla. Siempre O(n log n) y **estable** (no altera el orden de los iguales), pero usa memoria extra.
- **Quicksort**: elige un pivote, deja a un lado los menores y al otro los mayores, y repite. O(n log n) en promedio, muy rápido en la práctica, O(n²) en el peor caso.
- Los lenguajes usan híbridos: **Timsort** en Python y en `Array.prototype.sort` de V8.

**Divide y vencerás** es la idea de merge sort: partir el problema en subproblemas iguales, resolverlos y combinar. Los **algoritmos voraces** (*greedy*) toman en cada paso la decisión que parece mejor ahora; funcionan cuando esa elección local lleva al óptimo global, como fusionar intervalos tras ordenarlos.
@sirve
Para buscar en millones de registros, ordenar resultados y resolver problemas de planificación como agendas y rutas.
@porque
Ordenar una vez y después buscar en O(log n) es la base de los índices de bases de datos, los diccionarios y los buscadores.
@como
Merge sort divide hasta tener listas de un elemento (log n niveles) y en cada nivel mezcla n elementos en total: n × log n. La mezcla avanza dos índices tomando siempre el menor de los frentes.
@diario
Ordenar un mazo de exámenes entre dos personas: cada una ordena la mitad y luego los intercaláis tomando siempre el de menor nota de arriba.
@codigo python
def buscar(lista, x):
    izq, der = 0, len(lista) - 1 ## Límites inclusivos.
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == x:
            return medio
        if lista[medio] < x:
            izq = medio + 1 ## Descarta la mitad izquierda.
        else:
            der = medio - 1 ## Descarta la derecha.
    return -1
@guiado
En el editor libre con Python:
- Ejecuta la búsqueda binaria con una lista de 16 números y cuenta los pasos.
- Implementa la función mezclar(a, b) de dos listas ordenadas.
- Úsala para escribir merge sort recursivo.
- Compara tu resultado con sorted() en diez listas aleatorias.
@solo
Implementa quicksort y encuentra una entrada que lo haga lento con un pivote mal elegido.
@proyecto
Crea un visualizador de algoritmos de ordenamiento en el navegador que anime burbuja, inserción, merge sort y quicksort con barras de colores.
@errores
- Buscar con búsqueda binaria en datos desordenados :: Ordena primero o usa otra estructura.
- Calcular mal el medio o los límites :: Usa izq <= der y mueve medio ± 1.
- Aplicar una estrategia voraz sin comprobarla :: Busca un contraejemplo antes de confiar en ella.
@terminos
- binary search :: búsqueda binaria :: Búsqueda que descarta la mitad en cada paso.
- merge sort :: ordenamiento por mezcla :: Divide, ordena y mezcla.
- stable sort :: ordenamiento estable :: Mantiene el orden relativo de los iguales.
- greedy algorithm :: algoritmo voraz :: Elige lo mejor en cada paso.
@resumen
- Búsqueda binaria: O(log n) sobre datos ordenados.
- Merge sort garantiza O(n log n); quicksort es rápido en promedio.
- Divide y vencerás parte; voraz decide localmente.
@recursos
- Algoritmos de ordenamiento en Khan Academy :: https://es.khanacademy.org/computing/computer-science/algorithms
- Visualizaciones de ordenamiento (VisuAlgo) :: https://visualgo.net/es/sorting
@quiz
? ¿Qué requisito tiene la búsqueda binaria?
* Que los datos estén ordenados
- Que no haya repetidos
- Que la lista sea pequeña
~ Sin orden no se puede descartar una mitad.
? ¿Qué garantiza merge sort?
* O(n log n) en todos los casos
- O(n) siempre
- No usar memoria extra
~ Divide en log n niveles.
? ¿Qué hace un algoritmo voraz?
* Elige en cada paso la opción que parece mejor ahora
- Prueba todas las combinaciones
- Divide el problema en mitades
~ Decide localmente.

# Recursión y programación dinámica | 60 | tecnicas-formas-de-subir-una-escalera,tecnicas-cambio-con-menos-monedas,tecnicas-permutaciones
@objetivos
- Resolver problemas con recursión y backtracking
- Detectar subproblemas repetidos
- Aplicar memoización y tablas de programación dinámica
@explica
La **recursión** resuelve un problema a partir de versiones más pequeñas de sí mismo. Siempre necesita un **caso base** que no se llama a sí mismo.

El **backtracking** explora todas las opciones paso a paso y retrocede cuando una vía no sirve: permutaciones, sudokus, laberintos. Es exhaustivo y su coste suele ser exponencial.

Muchas recursiones calculan lo mismo una y otra vez. Fibonacci ingenuo calcula `fib(30)` llamando más de un millón de veces a funciones repetidas. La **programación dinámica** (DP) aprovecha dos propiedades:

- **Subproblemas superpuestos**: el mismo subproblema aparece muchas veces.
- **Subestructura óptima**: la solución óptima se construye con soluciones óptimas de subproblemas.

Hay dos formas de aplicarla:

- **Memoización** (de arriba abajo): la misma recursión, pero guardando cada resultado la primera vez que se calcula.
- **Tabulación** (de abajo arriba): llenar una tabla desde los casos pequeños hasta el grande, sin recursión.

Pasos para atacar un problema de DP: define qué significa `dp[i]`, escribe la relación con estados anteriores, fija los casos base y decide el orden de cálculo.
@sirve
Para problemas de optimización: rutas, presupuestos, mochilas, comparación de textos (el diff de Git usa DP), corrección ortográfica y bioinformática.
@porque
La DP convierte algoritmos exponenciales en polinómicos: problemas imposibles pasan a resolverse en milisegundos.
@como
Al memoizar, cada estado distinto se calcula una sola vez. La complejidad pasa a ser número de estados × trabajo por estado: para la escalera, n estados × O(1) = O(n).
@diario
Calcular cuánto cuesta un viaje con escalas: si ya sabes lo que cuesta llegar a cada ciudad intermedia, no lo recalculas para cada destino final.
@codigo python
from functools import cache
@cache ## Memoización automática: guarda cada resultado.
def formas(n):
    if n <= 1: ## Caso base.
        return 1
    return formas(n - 1) + formas(n - 2) ## Vienes del escalón anterior o del de antes.
def formas_tabla(n): ## Tabulación: de abajo arriba.
    dp = [1, 1] + [0] * max(0, n - 1)
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]
@guiado
En el editor libre con Python:
- Escribe fib(n) recursivo sin memoria y cuenta cuántas llamadas hace con n = 25.
- Añade @cache y vuelve a contar.
- Reescríbelo con una tabla y sin recursión.
- Reduce la tabla a dos variables.
@solo
Resuelve con DP el problema de la mochila: objetos con peso y valor, capacidad máxima, máximo valor posible.
@proyecto
Implementa la distancia de edición (Levenshtein) y úsala para un corrector que sugiera la palabra más cercana de un diccionario.
@errores
- Olvidar el caso base :: La recursión no termina y aparece RecursionError.
- Usar una estrategia voraz donde hace falta DP :: Con monedas 1, 3 y 4 y total 6, la voraz da 3 monedas y la óptima 2.
- Memoizar con argumentos mutables :: Las claves de la caché deben ser inmutables, como tuplas.
@terminos
- recursion :: recursión :: Función que se llama a sí misma.
- backtracking :: vuelta atrás :: Explorar opciones y retroceder cuando fallan.
- memoization :: memoización :: Guardar resultados de llamadas ya hechas.
- dynamic programming :: programación dinámica :: Resolver combinando soluciones de subproblemas.
@resumen
- Recursión: caso base y llamada más pequeña.
- Backtracking explora todo; DP evita repetir.
- Define el estado, la relación, los casos base y el orden.
@recursos
- Programación dinámica en Wikipedia :: https://es.wikipedia.org/wiki/Programaci%C3%B3n_din%C3%A1mica
- functools.cache :: https://docs.python.org/es/3/library/functools.html
@quiz
? ¿Qué necesita toda función recursiva?
* Un caso base
- Un ciclo for
- Una variable global
~ Sin él no termina.
? ¿Qué propiedades hacen aplicable la programación dinámica?
* Subproblemas superpuestos y subestructura óptima
- Datos ordenados
- Recursión sin caso base
~ Son las dos condiciones clásicas.
? ¿Qué es memoizar?
* Guardar el resultado de cada llamada para no repetirla
- Ejecutar en paralelo
- Ordenar la entrada
~ Cada estado se calcula una vez.

@examen
? ¿Qué complejidad tiene la búsqueda binaria?
* O(log n)
- O(n)
- O(n log n)
~ Descarta la mitad en cada paso.
? ¿Qué algoritmo de ordenamiento es O(n²) en su peor caso?
* Quicksort
- Merge sort
- Ninguno
~ Con un mal pivote degenera.
? ¿Qué técnica explora todas las opciones retrocediendo cuando fallan?
* Backtracking
- Búsqueda binaria
- Programación dinámica
~ Es búsqueda exhaustiva con vuelta atrás.
? ¿Qué diferencia la tabulación de la memoización?
* La tabulación llena una tabla de abajo arriba sin recursión
- La tabulación es más lenta siempre
- No hay diferencia
~ Son dos caminos para la misma idea.
? ¿Qué usa el diff de Git para comparar textos?
* Un algoritmo de programación dinámica
- Una búsqueda binaria
- Un montículo
~ La subsecuencia común más larga es DP.
