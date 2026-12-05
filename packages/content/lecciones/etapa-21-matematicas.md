=== logica-y-conjuntos
# Lógica proposicional | 45 | logica-implicacion-logica,logica-tabla-de-verdad
@objetivos
- Traducir frases a fórmulas con y, o, no, implicación y equivalencia
- Construir tablas de verdad y reconocer tautologías
- Aplicar las leyes de De Morgan al simplificar condiciones
@explica
La **lógica proposicional** estudia frases que son verdaderas o falsas (**proposiciones**) y cómo se combinan. Es la matemática de cada `if` que escribes.

Los **conectivos**:

- **Negación** ¬p («no p»): `not p`, `!p`.
- **Conjunción** p ∧ q («p y q»): verdadera solo si ambas lo son.
- **Disyunción** p ∨ q («p o q»): verdadera si al menos una lo es.
- **Implicación** p → q («si p, entonces q»): solo es falsa cuando p es verdadera y q falsa. Equivale a ¬p ∨ q.
- **Equivalencia** p ↔ q: verdadera cuando ambas tienen el mismo valor.

Una **tabla de verdad** lista el valor de una fórmula en todas las combinaciones: con n variables hay 2ⁿ filas. Una fórmula siempre verdadera es una **tautología**; siempre falsa, una **contradicción**.

Las **leyes de De Morgan** son las más útiles para programar:

- ¬(p ∧ q) ≡ ¬p ∨ ¬q
- ¬(p ∨ q) ≡ ¬p ∧ ¬q

Así, `!(esAdmin && activo)` es lo mismo que `!esAdmin || !activo`.

Los **cuantificadores** amplían la lógica a colecciones: ∀ («para todo», `every`, `all`) y ∃ («existe», `some`, `any`).
@sirve
Para escribir condiciones correctas y simples, entender especificaciones y razonar sobre el comportamiento de un programa.
@porque
Una condición mal negada es uno de los errores más frecuentes. Con lógica formal se simplifica sin miedo y se demuestra que dos condiciones son equivalentes.
@como
Los circuitos de la CPU son lógica proposicional hecha con transistores: las puertas AND, OR y NOT combinadas forman sumadores, comparadores y memoria.
@diario
«Si llueve, llevo paraguas» solo se incumple si llueve y no llevas paraguas. Si no llueve, lleves o no paraguas, no has mentido.
@codigo python
def implica(p, q):
    return (not p) or q ## p → q equivale a ¬p ∨ q.
for p in (False, True): ## Todas las combinaciones: 2² = 4 filas.
    for q in (False, True):
        de_morgan = (not (p and q)) == ((not p) or (not q)) ## Siempre True: tautología.
        print(p, q, implica(p, q), de_morgan)
print(all(x > 0 for x in [1, 2, 3]), any(x > 2 for x in [1, 2, 3])) ## ∀ y ∃.
@guiado
Trabaja en papel y comprueba en el editor libre con Python.
- Escribe la tabla de verdad de p → q.
- Comprueba con una tabla que p → q y ¬q → ¬p (el contrarrecíproco) son equivalentes.
- Simplifica la condición not (edad < 18 or not tiene_permiso) con De Morgan.
- Verifica tu simplificación evaluando las cuatro combinaciones en Python.
@solo
Busca en tus proyectos una condición con varias negaciones y reescríbela de forma más clara demostrando que es equivalente.
@proyecto
Construye un evaluador de fórmulas lógicas: recibe un texto como «(p y q) -> r», genera su tabla de verdad completa y dice si es tautología, contradicción o contingencia.
@errores
- Negar «a y b» como «no a y no b» :: Por De Morgan es «no a o no b».
- Creer que p → q implica q → p :: Son distintas: comprueba con la tabla.
- Olvidar la precedencia de not en Python :: Usa paréntesis: not tiene menos precedencia que ==.
@terminos
- proposition :: proposición :: Frase verdadera o falsa.
- truth table :: tabla de verdad :: Valores de una fórmula en todas las combinaciones.
- tautology :: tautología :: Fórmula siempre verdadera.
- De Morgan's laws :: leyes de De Morgan :: Cómo negar conjunciones y disyunciones.
@resumen
- Cinco conectivos: no, y, o, implica y equivale.
- 2ⁿ filas en una tabla de verdad.
- De Morgan para negar condiciones compuestas.
@recursos
- Lógica proposicional en Khan Academy (en inglés) :: https://www.khanacademy.org/computing/computer-science
- Mathematics for Computer Science, MIT (en inglés, gratis) :: https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/
@quiz
? ¿Cuándo es falsa la implicación p → q?
* Cuando p es verdadera y q es falsa
- Cuando p es falsa
- Cuando ambas son falsas
~ Es el único caso en que se incumple.
? ¿A qué equivale ¬(p ∧ q)?
* ¬p ∨ ¬q
- ¬p ∧ ¬q
- p ∨ q
~ Ley de De Morgan.
? ¿Cuántas filas tiene la tabla de verdad de 3 variables?
* 8
- 6
- 3
~ 2 elevado a 3.

# Conjuntos, demostraciones e inducción | 50 | logica-operaciones-con-conjuntos,logica-conjunto-potencia
@objetivos
- Operar con conjuntos y relacionarlos con estructuras de datos y SQL
- Conocer las formas básicas de demostración
- Demostrar propiedades por inducción matemática
@explica
Un **conjunto** es una colección sin orden ni repetidos. Sus operaciones son la **unión** A ∪ B, la **intersección** A ∩ B, la **diferencia** A − B y la **diferencia simétrica** (lo que está en uno solo). El **conjunto potencia** de A son todos sus subconjuntos: si A tiene n elementos, tiene 2ⁿ. Las consultas SQL `UNION`, `INTERSECT` y `EXCEPT`, y el `Set` de JavaScript, son teoría de conjuntos.

Una **demostración** convence a cualquiera, sin excepciones, de que algo es cierto siempre. Formas básicas:

- **Directa**: de las hipótesis a la conclusión paso a paso.
- **Por contradicción**: supones lo contrario y llegas a un absurdo (así se demuestra que hay infinitos primos).
- **Por contraejemplo**: para refutar un «siempre» basta un caso que falle.

La **inducción matemática** demuestra que algo vale para todo n ≥ 0 en dos pasos:

1. **Caso base**: vale para n = 0 (o 1).
2. **Paso inductivo**: si vale para n, vale para n + 1.

Como fichas de dominó: si cae la primera y cada una tira la siguiente, caen todas. Es la misma estructura que la **recursión**: el caso base y la llamada más pequeña. Por eso la inducción es la herramienta para demostrar que un algoritmo recursivo es correcto.
@sirve
Para razonar sobre colecciones, entender bases de datos y demostrar que tus algoritmos funcionan para cualquier entrada, no solo para las que probaste.
@porque
Las pruebas comprueban algunos casos; una demostración los cubre todos. En software crítico, la diferencia importa.
@como
Una invariante de ciclo es inducción aplicada a un programa: se demuestra que es cierta antes del ciclo (caso base) y que cada vuelta la conserva (paso inductivo); al terminar, la invariante más la condición de salida dan el resultado.
@diario
Una escalera: si puedes subir al primer peldaño y desde cualquier peldaño puedes subir al siguiente, puedes llegar a cualquier altura.
@codigo python
a, b = {1, 2, 3}, {2, 3, 4}
print(a | b, a & b, a - b, a ^ b) ## Unión, intersección, diferencia y simétrica.
def suma_hasta(n): ## Por inducción: suma_hasta(n) == n(n+1)/2.
    return 0 if n == 0 else n + suma_hasta(n - 1) ## Caso base y paso.
assert all(suma_hasta(n) == n * (n + 1) // 2 for n in range(200)) ## Comprobar no es demostrar, pero da confianza.
@guiado
Demuestra por inducción que 1 + 2 + … + n = n(n+1)/2.
- Comprueba el caso base con n = 1.
- Escribe la hipótesis: supón que vale para n.
- Suma n + 1 a ambos lados y simplifica hasta obtener (n+1)(n+2)/2.
- Escribe en Python una comprobación para los primeros 1000 valores.
@solo
Demuestra por inducción que un conjunto de n elementos tiene 2ⁿ subconjuntos.
@proyecto
Escribe un documento con tres demostraciones de corrección de algoritmos que ya conoces (suma de una lista, búsqueda binaria y merge sort) usando invariantes de ciclo e inducción.
@errores
- Confundir comprobar muchos casos con demostrar :: Una demostración cubre todos los casos.
- Olvidar el caso base en la inducción :: Sin él la demostración no se sostiene.
- Suponer lo que quieres demostrar :: La hipótesis inductiva es para n, no para n + 1.
@terminos
- set :: conjunto :: Colección sin orden ni repetidos.
- power set :: conjunto potencia :: Conjunto de todos los subconjuntos.
- proof by contradiction :: reducción al absurdo :: Suponer lo contrario y llegar a una contradicción.
- mathematical induction :: inducción matemática :: Caso base más paso inductivo.
- loop invariant :: invariante de ciclo :: Propiedad que se conserva en cada vuelta.
@resumen
- Unión, intersección, diferencia y potencia; SQL y Set las usan.
- Demostraciones directas, por contradicción y por contraejemplo.
- Inducción: caso base y paso inductivo, como la recursión.
@recursos
- Inducción matemática en Wikipedia :: https://es.wikipedia.org/wiki/Inducci%C3%B3n_matem%C3%A1tica
- Book of Proof (en inglés, gratis) :: https://www.people.vcu.edu/~rhammack/BookOfProof/
@quiz
? ¿Cuántos subconjuntos tiene un conjunto de 3 elementos?
* 8
- 6
- 3
~ 2 elevado a 3.
? ¿Qué dos pasos tiene la inducción?
* Caso base y paso inductivo
- Hipótesis y conclusión
- Ejemplo y contraejemplo
~ Como fichas de dominó.
? ¿Qué basta para refutar una afirmación de «siempre»?
* Un contraejemplo
- Muchos ejemplos que la cumplan
- Una tabla de verdad
~ Un solo caso que falle.

@examen
? ¿Qué es una tautología?
* Una fórmula verdadera en todas las combinaciones
- Una fórmula siempre falsa
- Una fórmula con dos variables
~ Todas las filas dan verdadero.
? ¿A qué equivale p → q?
* ¬p ∨ q
- p ∧ q
- q → p
~ Solo falla con p verdadera y q falsa.
? ¿Qué operación SQL corresponde a la intersección?
* INTERSECT
- UNION
- JOIN siempre
~ Filas presentes en ambas consultas.
? ¿Qué estructura de programación se parece a la inducción?
* La recursión
- El switch
- La herencia
~ Caso base y paso más pequeño.
? ¿Qué es una invariante de ciclo?
* Una propiedad que se mantiene cierta en cada vuelta
- Una variable que no cambia nunca
- Un ciclo infinito
~ Sirve para demostrar que el ciclo es correcto.

=== matematica-discreta
# Divisibilidad, aritmética modular y primos | 50 | discreta-maximo-comun-divisor,discreta-exponenciacion-modular,discreta-criba-de-eratostenes
@objetivos
- Calcular divisores comunes con el algoritmo de Euclides
- Operar con aritmética modular
- Reconocer el papel de los números primos en la criptografía
@explica
La **aritmética modular** trabaja con los restos de dividir entre un número m: es la «aritmética del reloj». 15 horas después de las 10 son las 1, porque (10 + 15) mod 12 = 1. Se escribe a ≡ b (mod m) cuando a y b dan el mismo resto.

Tiene propiedades muy útiles: se puede reducir en cada paso, (a · b) mod m = ((a mod m) · (b mod m)) mod m, así que nunca necesitas números gigantes. La **exponenciación rápida** calcula aᵉ mod m elevando al cuadrado: con un exponente de 2048 bits hace unas 2048 multiplicaciones, no 2²⁰⁴⁸.

El **máximo común divisor** se calcula con el **algoritmo de Euclides**: mcd(a, b) = mcd(b, a mod b), hasta que el resto es 0. Tiene más de 2000 años y es O(log n).

Un **número primo** solo es divisible por 1 y por sí mismo. Todo entero se descompone de forma única en primos. La **criba de Eratóstenes** encuentra todos los primos hasta n tachando múltiplos.

En **RSA** la clave pública es el producto de dos primos enormes: multiplicarlos es fácil, pero factorizar el resultado es prácticamente imposible. La seguridad de HTTPS, de las firmas y de muchas criptomonedas descansa en esta asimetría y en la aritmética modular.
@sirve
Para entender la criptografía, las funciones hash, los turnos circulares, los dígitos de control y los relojes.
@porque
El resto de una división aparece en todas partes en programación: alternar colores de filas, repartir en servidores, dar la vuelta a un búfer, validar un número de tarjeta.
@como
RSA elige dos primos p y q, calcula n = p · q y dos exponentes e y d tales que (mᵉ)ᵈ ≡ m (mod n). Cifrar es elevar a e; descifrar, elevar a d. Sin conocer p y q no se puede calcular d.
@diario
Un reloj: da igual cuántas horas sumes, la aguja siempre queda entre 1 y 12. Eso es trabajar módulo 12.
@codigo python
print(25 % 12, (10 + 15) % 12) ## Aritmética del reloj: 1 y 1.
def mcd(a, b):
    while b: ## Euclides: mcd(a, b) = mcd(b, a % b).
        a, b = b, a % b
    return a
print(mcd(1071, 462)) ## 21
print(pow(7, 128, 13)) ## Python trae la exponenciación modular: 3
@guiado
En el editor libre con Python:
- Calcula a mano mcd(48, 18) con Euclides y compruébalo.
- Calcula 2^100 mod 7 reduciendo en cada paso y compáralo con pow(2, 100, 7).
- Escribe la criba para n = 50.
- Cifra y descifra el número 42 con RSA de juguete: p = 61, q = 53, e = 17, d = 2753.
@solo
Implementa el algoritmo de Luhn que valida números de tarjetas de crédito usando aritmética modular.
@proyecto
Construye una mini biblioteca de RSA educativa en Python: genera primos con la prueba de Miller-Rabin, crea claves, cifra y descifra textos cortos y explica en el README por qué no debe usarse en producción.
@errores
- Calcular aᵉ completo y luego el resto :: Reduce módulo m en cada multiplicación.
- Probar primalidad dividiendo hasta n :: Basta hasta la raíz de n.
- Escribir tu propia criptografía para producción :: Usa bibliotecas auditadas.
@terminos
- modular arithmetic :: aritmética modular :: Operar con restos de una división.
- greatest common divisor :: máximo común divisor :: Mayor número que divide a ambos.
- prime number :: número primo :: Divisible solo por 1 y por sí mismo.
- modular exponentiation :: exponenciación modular :: Potencia calculada módulo m.
@resumen
- Módulo m: restos y la aritmética del reloj.
- Euclides para el mcd; exponenciación rápida para potencias enormes.
- RSA se apoya en que factorizar es difícil.
@recursos
- Criptografía en Khan Academy (en inglés) :: https://www.khanacademy.org/computing/computer-science/cryptography
- RSA en Wikipedia :: https://es.wikipedia.org/wiki/RSA
@quiz
? ¿Cuánto es 17 mod 5?
* 2
- 3
- 12
~ 17 = 3 · 5 + 2.
? ¿Qué calcula el algoritmo de Euclides?
* El máximo común divisor
- Los números primos
- El mínimo común múltiplo directamente
~ mcd(a, b) = mcd(b, a mod b).
? ¿En qué dificultad se apoya RSA?
* En factorizar el producto de dos primos grandes
- En sumar números grandes
- En ordenar listas
~ Multiplicar es fácil; factorizar, no.

# Combinatoria y recurrencias | 50 | discreta-combinaciones,discreta-torres-de-hanoi
@objetivos
- Contar con las reglas de la suma y el producto, permutaciones y combinaciones
- Plantear y resolver recurrencias sencillas
- Usar el conteo para estimar el coste de un algoritmo
@explica
La **combinatoria** es el arte de contar sin enumerar.

- **Regla del producto**: si hay a formas de hacer una cosa y b de hacer otra, hay a · b formas de hacer ambas. Una contraseña de 8 caracteres con 62 símbolos posibles tiene 62⁸ ≈ 218 billones de combinaciones.
- **Permutaciones**: ordenar n elementos distintos se puede de n! formas.
- **Variaciones**: elegir k de n con orden: n! / (n − k)!.
- **Combinaciones**: elegir k de n sin orden: C(n, k) = n! / (k! (n − k)!). Elegir 5 cartas de 52 da 2 598 960 manos.
- **Principio del palomar**: si metes n + 1 palomas en n agujeros, algún agujero tiene dos. Por eso toda función hash tiene colisiones.

Una **recurrencia** define un valor a partir de los anteriores: Fibonacci F(n) = F(n−1) + F(n−2). El coste de los algoritmos recursivos se expresa así:

- Búsqueda binaria: T(n) = T(n/2) + 1 → O(log n).
- Merge sort: T(n) = 2T(n/2) + n → O(n log n).
- Torres de Hanói: T(n) = 2T(n−1) + 1 → 2ⁿ − 1.

El **teorema maestro** da la solución de las recurrencias de tipo divide y vencerás sin cálculos largos.
@sirve
Para estimar cuántos casos tiene que considerar un algoritmo, medir la fuerza de una contraseña y analizar algoritmos recursivos.
@porque
Saber que un problema tiene n! casos te dice, antes de programar, que la fuerza bruta no sirve para n = 20.
@como
Para resolver una recurrencia se puede desplegar unas cuantas veces y buscar el patrón: T(n) = 2T(n−1) + 1 = 4T(n−2) + 3 = 8T(n−3) + 7… que lleva a 2ⁿ − 1.
@diario
Un candado de tres ruedas con 10 números cada una: 10 × 10 × 10 = 1000 combinaciones. Probarlas todas es fuerza bruta.
@codigo python
from math import comb, factorial, perm
print(factorial(5), perm(5, 2), comb(5, 2)) ## 120 permutaciones, 20 variaciones, 10 combinaciones.
print(62 ** 8) ## Contraseñas de 8 caracteres alfanuméricos.
def hanoi(n): ## Recurrencia T(n) = 2T(n-1) + 1.
    return 0 if n == 0 else 2 * hanoi(n - 1) + 1
print([hanoi(n) for n in range(6)]) ## [0, 1, 3, 7, 15, 31] = 2ⁿ - 1
@guiado
Cuenta y comprueba en el editor libre con Python.
- ¿Cuántas matrículas hay con 4 dígitos y 3 letras de 26?
- ¿De cuántas formas se elige un equipo de 3 personas entre 10?
- Escribe la recurrencia del número de movimientos de Hanói y compruébala para n = 1 a 10.
- Usa el principio del palomar para explicar por qué dos personas de una ciudad grande tienen el mismo número de cabellos.
@solo
Calcula cuánto tardaría un atacante en probar todas las contraseñas de 8, 10 y 12 caracteres a mil millones de intentos por segundo.
@proyecto
Crea una calculadora de fuerza de contraseñas que estime las combinaciones según los tipos de caracteres usados y el tiempo de un ataque por fuerza bruta, y explique cómo mejorarla.
@errores
- Usar permutaciones cuando el orden no importa :: Si el orden no importa, son combinaciones.
- Calcular factoriales enormes para luego dividir :: Multiplica y divide paso a paso.
- Creer que un hash no puede tener colisiones :: El principio del palomar las garantiza.
@terminos
- combinatorics :: combinatoria :: Técnicas para contar.
- permutation :: permutación :: Ordenación de elementos.
- combination :: combinación :: Selección sin orden.
- pigeonhole principle :: principio del palomar :: Más objetos que cajas obliga a repetir.
- recurrence relation :: relación de recurrencia :: Definición de un valor a partir de los anteriores.
@resumen
- Regla del producto, permutaciones, variaciones y combinaciones.
- El principio del palomar garantiza colisiones.
- Las recurrencias describen el coste de los algoritmos recursivos.
@recursos
- Teorema maestro en Wikipedia :: https://es.wikipedia.org/wiki/Teorema_maestro
- Combinatoria en Khan Academy :: https://es.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations
@quiz
? ¿Cuántas formas hay de ordenar 4 libros distintos?
* 24
- 16
- 4
~ 4! = 24.
? ¿Qué cuenta C(n, k)?
* Las formas de elegir k elementos de n sin importar el orden
- Las formas de ordenar n elementos
- Las potencias de n
~ Combinaciones.
? ¿Qué complejidad da la recurrencia T(n) = 2T(n/2) + n?
* O(n log n)
- O(n²)
- O(log n)
~ Es la de merge sort.

@examen
? ¿Cuánto es (7 + 8) mod 12?
* 3
- 15
- 1
~ La aritmética del reloj.
? ¿Qué calcula mcd(48, 18)?
* 6
- 3
- 2
~ Euclides: 48, 18, 12, 6, 0.
? ¿Cuántos movimientos necesitan 5 discos en Hanói?
* 31
- 25
- 32
~ 2⁵ − 1.
? ¿Por qué toda función hash tiene colisiones?
* Por el principio del palomar: hay más entradas posibles que salidas
- Por errores de programación
- Por usar números primos
~ Más palomas que agujeros.
? ¿Qué técnica calcula aᵉ mod m eficientemente?
* La exponenciación rápida elevando al cuadrado
- Multiplicar a por sí mismo e veces
- La criba de Eratóstenes
~ O(log e) multiplicaciones.

=== probabilidad-y-estadistica
# Probabilidad y teorema de Bayes | 50 | estadistica-probabilidad-con-dos-dados,estadistica-teorema-de-bayes
@objetivos
- Calcular probabilidades contando casos
- Usar la probabilidad condicional y la independencia
- Aplicar el teorema de Bayes y evitar la falacia de la tasa base
@explica
La **probabilidad** de un suceso, cuando todos los resultados son igual de probables, es casos favorables entre casos posibles. Con dos dados hay 36 resultados; 6 suman 7, así que P(suma 7) = 6/36 = 1/6.

Reglas básicas:

- 0 ≤ P(A) ≤ 1 y P(no A) = 1 − P(A).
- **Unión**: P(A o B) = P(A) + P(B) − P(A y B).
- **Probabilidad condicional**: P(A | B) = P(A y B) / P(B), la probabilidad de A sabiendo que ocurrió B.
- **Independencia**: A y B son independientes si P(A y B) = P(A) · P(B). Lanzar una moneda no recuerda el lanzamiento anterior.

El **teorema de Bayes** invierte una condicional:

P(A | B) = P(B | A) · P(A) / P(B)

Ejemplo clásico: una enfermedad afecta al 1 %; el test detecta el 99 % de los casos y da un 5 % de falsos positivos. Si das positivo, ¿cuál es la probabilidad de estar enfermo? No es 99 %: es alrededor del **17 %**, porque hay muchas más personas sanas que dan falso positivo que enfermas. Ignorar la proporción inicial es la **falacia de la tasa base**.

El **valor esperado** es la media ponderada de los resultados por su probabilidad: sirve para decidir con incertidumbre.
@sirve
Para filtros de spam, sistemas de recomendación, pruebas A/B, detección de fraude, modelos de IA y para tomar decisiones con datos incompletos.
@porque
La intuición falla con la probabilidad. Un sistema que alerta de un fraude «con 99 % de precisión» puede equivocarse en la mayoría de sus alertas si el fraude es raro.
@como
Los clasificadores bayesianos ingenuos calculan, para cada palabra de un correo, cuánto más frecuente es en el spam que en el correo legítimo, y combinan esas pruebas con Bayes suponiendo que las palabras son independientes.
@diario
Un detector de humo muy sensible pita a menudo cuando cocinas. La mayoría de sus pitidos no son incendios, aunque detecte casi todos los incendios reales.
@codigo python
from fractions import Fraction
favorables = sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 7)
print(Fraction(favorables, 36)) ## 1/6
prev, sens, fp = 0.01, 0.99, 0.05
positivo = sens * prev + fp * (1 - prev) ## Probabilidad total de dar positivo.
print(round(sens * prev / positivo, 3)) ## Bayes: 0.167, no 0.99.
@guiado
Experimenta en el editor libre con Python.
- Calcula la probabilidad de cada suma de dos dados y comprueba que suman 1.
- Simula 100 000 lanzamientos con random y compara con lo calculado.
- Aplica Bayes al ejemplo del test con una prevalencia del 10 % y del 0,1 %.
- Explica con tus palabras por qué cambia tanto el resultado.
@solo
Calcula la probabilidad de que en un grupo de 23 personas dos cumplan años el mismo día (la paradoja del cumpleaños) y compruébalo con una simulación.
@proyecto
Construye un filtro de spam bayesiano sencillo: entrena con un conjunto de mensajes etiquetados, calcula probabilidades por palabra y mide su precisión y su exhaustividad con mensajes nuevos.
@errores
- Confundir P(A | B) con P(B | A) :: Usa Bayes para invertir la condicional.
- Ignorar la tasa base :: Ten en cuenta lo frecuente que es el suceso.
- Creer que el azar compensa (la falacia del jugador) :: Los sucesos independientes no tienen memoria.
@terminos
- probability :: probabilidad :: Medida de lo posible que es un suceso.
- conditional probability :: probabilidad condicional :: Probabilidad sabiendo que ocurrió otro suceso.
- Bayes' theorem :: teorema de Bayes :: Fórmula para invertir una condicional.
- base rate fallacy :: falacia de la tasa base :: Ignorar la frecuencia inicial.
- expected value :: valor esperado :: Media ponderada por la probabilidad.
@resumen
- Favorables entre posibles; complemento, unión e independencia.
- P(A | B) = P(A y B) / P(B).
- Bayes invierte condicionales y obliga a mirar la tasa base.
@recursos
- Probabilidad en Khan Academy :: https://es.khanacademy.org/math/statistics-probability/probability-library
- Visualización del teorema de Bayes (Seeing Theory, en inglés) :: https://seeing-theory.brown.edu/
@quiz
? ¿Cuál es la probabilidad de sacar suma 2 con dos dados?
* 1/36
- 1/12
- 1/6
~ Solo 1 + 1.
? ¿Qué es la falacia de la tasa base?
* Ignorar lo frecuente que es el suceso al interpretar una prueba
- Usar decimales en vez de fracciones
- Lanzar pocas veces un dado
~ Con sucesos raros, los falsos positivos dominan.
? Si A y B son independientes, ¿cuánto es P(A y B)?
* P(A) · P(B)
- P(A) + P(B)
- P(A | B) + P(B)
~ Es la definición de independencia.

# Estadística descriptiva y distribuciones | 45 | estadistica-media-mediana-y-moda,estadistica-desviacion-estandar
@objetivos
- Resumir datos con media, mediana, moda, varianza y desviación estándar
- Reconocer la distribución normal y otras frecuentes
- Interpretar muestras, correlación y pruebas A/B sin engañarse
@explica
La **estadística descriptiva** resume muchos datos en pocos números:

- **Media**: la suma entre la cantidad. Sensible a valores extremos.
- **Mediana**: el valor central de los datos ordenados. Resiste los extremos: el sueldo mediano describe mejor un país que el medio.
- **Moda**: el valor más frecuente.
- **Varianza** y **desviación estándar**: cuánto se alejan los datos de la media. La desviación está en las mismas unidades que los datos.
- **Percentiles**: el p99 de la latencia es el valor que solo supera el 1 % de las peticiones.

Distribuciones frecuentes: la **uniforme** (un dado), la **normal** o campana de Gauss (alturas, errores de medida; el 68 % de los datos está a una desviación de la media y el 95 % a dos), la **binomial** (éxitos en n intentos) y las de **cola larga** (tiempos de respuesta, ingresos), donde la media engaña.

Trabajamos casi siempre con **muestras**: una muestra pequeña o sesgada lleva a conclusiones falsas. Una **correlación** entre dos variables no implica que una cause la otra. En una **prueba A/B** se comparan dos versiones con usuarios asignados al azar y se comprueba si la diferencia es **estadísticamente significativa** o puede deberse al azar.
@sirve
Para medir rendimiento, analizar el uso de un producto, detectar anomalías y entender las métricas de los modelos de IA.
@porque
Los datos sin estadística engañan: una media puede esconder a los usuarios que sufren, y una diferencia pequeña en una prueba A/B puede ser solo ruido.
@como
Python incluye el módulo statistics (mean, median, mode, stdev) y pandas calcula estas medidas sobre columnas enteras con describe().
@diario
Si Bill Gates entra en un bar, el patrimonio medio de los clientes se dispara; el mediano apenas cambia.
@codigo python
import statistics as st
latencias = [120, 95, 110, 105, 2300, 98, 101] ## Un valor extremo.
print(st.mean(latencias)) ## La media se dispara: unos 418.
print(st.median(latencias)) ## La mediana resiste: 105.
print(round(st.pstdev([2, 4, 4, 4, 5, 5, 7, 9]), 2)) ## Desviación poblacional: 2.0
@guiado
Analiza unos datos en el editor libre con Python.
- Genera 1000 valores con random.gauss(170, 10) como alturas.
- Calcula media, mediana y desviación estándar.
- Cuenta qué porcentaje queda a menos de una y de dos desviaciones de la media.
- Añade diez valores extremos y observa cómo cambian la media y la mediana.
@solo
Analiza los tiempos de respuesta de una API tuya: calcula media, mediana, p95 y p99 y explica cuál describiría mejor la experiencia de los usuarios.
@proyecto
Construye un panel de análisis de una prueba A/B: recibe conversiones de dos variantes, calcula las tasas, su intervalo de confianza y si la diferencia es significativa, con una explicación en lenguaje sencillo.
@errores
- Usar la media con datos de cola larga :: Usa mediana y percentiles.
- Confundir correlación con causalidad :: Busca un experimento o una explicación causal.
- Sacar conclusiones con muestras pequeñas o sesgadas :: Calcula el tamaño de muestra necesario y aleatoriza.
@terminos
- mean :: media :: Suma entre la cantidad.
- median :: mediana :: Valor central de los datos ordenados.
- standard deviation :: desviación estándar :: Medida de dispersión respecto a la media.
- normal distribution :: distribución normal :: Campana de Gauss.
- statistical significance :: significación estadística :: Diferencia difícil de explicar por azar.
@resumen
- Media, mediana y moda; varianza y desviación.
- Normal, binomial y cola larga.
- Muestras, correlación y pruebas A/B con cuidado.
@recursos
- Módulo statistics de Python :: https://docs.python.org/es/3/library/statistics.html
- Seeing Theory (en inglés) :: https://seeing-theory.brown.edu/
@quiz
? ¿Qué medida resiste mejor los valores extremos?
* La mediana
- La media
- La varianza
~ Solo importa el valor central.
? En una normal, ¿qué porcentaje está a menos de dos desviaciones de la media?
* Alrededor del 95 %
- El 50 %
- El 100 %
~ Regla 68-95-99,7.
? ¿Qué implica una correlación entre dos variables?
* Que varían juntas, no necesariamente que una cause la otra
- Que una causa la otra
- Que son independientes
~ Correlación no es causalidad.

@examen
? ¿Cuál es la probabilidad de un suceso imposible?
* 0
- 1
- 0,5
~ La probabilidad va de 0 a 1.
? ¿Qué invierte el teorema de Bayes?
* Una probabilidad condicional
- Una matriz
- Una lista
~ De P(B | A) a P(A | B).
? ¿Qué mide la desviación estándar?
* Cuánto se alejan los datos de la media
- El valor más frecuente
- El valor central
~ Es la dispersión.
? ¿Qué se compara en una prueba A/B?
* Dos versiones con usuarios asignados al azar
- Dos servidores
- Dos lenguajes
~ Y se comprueba si la diferencia es significativa.
? ¿Por qué el p99 es útil en latencia?
* Muestra la experiencia de los usuarios más lentos
- Es la media
- Ignora los valores altos
~ Solo el 1 % lo supera.

=== algebra-lineal-para-ia
# Vectores, producto punto y embeddings | 50 | algebra-producto-punto,algebra-similitud-coseno
@objetivos
- Operar con vectores: suma, escalado, norma y producto punto
- Medir similitud con el coseno
- Entender cómo los embeddings representan significado
@explica
Un **vector** es una lista ordenada de números: un punto o una flecha en un espacio de n dimensiones. `[3, 4]` está en 2D; un embedding de texto puede tener 1536 dimensiones.

Operaciones básicas:

- **Suma** componente a componente y **escalado** (multiplicar por un número).
- **Norma** o longitud: ‖v‖ = √(v₁² + v₂² + …). La norma de [3, 4] es 5.
- **Producto punto**: u · v = u₁v₁ + u₂v₂ + … Si es 0, los vectores son perpendiculares.
- **Similitud coseno**: (u · v) / (‖u‖ ‖v‖). Vale 1 si apuntan igual, 0 si no tienen relación y −1 si son opuestos. Ignora la longitud y compara la dirección.

Los **embeddings** son vectores que un modelo aprende de forma que textos, imágenes o productos parecidos queden cerca. «perro» y «cachorro» tienen una similitud coseno alta; «perro» y «factura», baja. La **búsqueda semántica** y **RAG** convierten la pregunta en un vector y buscan los documentos con mayor similitud en una **base de datos vectorial**.

Una **neurona artificial** calcula un producto punto entre sus pesos y sus entradas, le suma un sesgo y aplica una función de activación.
@sirve
Para entender cómo funcionan la búsqueda semántica, las recomendaciones y los modelos de lenguaje que usas como desarrollador.
@porque
Todo lo que hace un modelo de IA es álgebra lineal a gran escala. Sin ella, los embeddings y las bases vectoriales son cajas negras.
@como
Las bases vectoriales no comparan la pregunta con millones de vectores uno a uno: usan índices aproximados (como HNSW, un grafo de vecinos) que encuentran los más cercanos en tiempo casi logarítmico.
@diario
Describir películas con tres números (acción, humor, romance): dos películas con números parecidos se parecen, aunque una dure el doble.
@codigo python
def punto(u, v):
    return sum(a * b for a, b in zip(u, v)) ## Suma de productos.
def norma(v):
    return punto(v, v) ** 0.5
def coseno(u, v):
    return punto(u, v) / (norma(u) * norma(v)) ## Compara direcciones.
peliculas = {"Acción 1": [9, 2, 1], "Acción 2": [8, 3, 1], "Romance": [1, 2, 9]}
print(round(coseno(peliculas["Acción 1"], peliculas["Acción 2"]), 3)) ## Muy parecidas: 0.99
@guiado
Construye un recomendador de juguete en el editor libre con Python.
- Describe cinco películas con vectores de tres características.
- Calcula la similitud coseno de cada par.
- Para una película dada, recomienda la más parecida.
- Duplica los valores de un vector y comprueba que el coseno no cambia.
@solo
Explica por qué se usa el coseno y no la distancia euclidiana para comparar textos de longitudes muy distintas.
@proyecto
Crea un buscador semántico de tus apuntes: genera embeddings con un modelo (local con Ollama o por API), guárdalos y responde preguntas devolviendo los tres fragmentos más similares.
@errores
- Comparar vectores de dimensiones distintas :: Comprueba las dimensiones antes de operar.
- Dividir por una norma cero :: Un vector nulo no tiene dirección; trátalo aparte.
- Mezclar embeddings de modelos distintos :: Solo son comparables los del mismo modelo.
@terminos
- vector :: vector :: Lista ordenada de números.
- dot product :: producto punto :: Suma de los productos de las componentes.
- norm :: norma :: Longitud de un vector.
- cosine similarity :: similitud coseno :: Medida de la dirección común de dos vectores.
- embedding :: representación vectorial :: Vector que captura el significado.
@resumen
- Vectores: suma, escalado, norma y producto punto.
- El coseno compara direcciones.
- Embeddings y bases vectoriales son álgebra lineal aplicada.
@recursos
- Esencia del álgebra lineal, 3Blue1Brown (vídeos con subtítulos) :: https://www.3blue1brown.com/topics/linear-algebra
- Embeddings explicados por Google (en inglés) :: https://developers.google.com/machine-learning/crash-course/embeddings
@quiz
? ¿Qué indica un producto punto igual a 0?
* Que los vectores son perpendiculares
- Que son iguales
- Que uno es el doble del otro
~ No comparten dirección.
? ¿Qué compara la similitud coseno?
* La dirección de los vectores, sin importar su longitud
- Solo la longitud
- La cantidad de componentes
~ Por eso sirve para textos de distinto tamaño.
? ¿Qué es un embedding?
* Un vector que representa el significado de un dato
- Un tipo de base de datos relacional
- Una imagen comprimida
~ Lo aprende un modelo.

# Matrices y transformaciones | 50 | algebra-multiplicar-matrices,algebra-rotar-un-punto
@objetivos
- Multiplicar matrices y entender sus dimensiones
- Usar matrices para transformar puntos
- Relacionar la multiplicación de matrices con las redes neuronales y las GPU
@explica
Una **matriz** es una tabla de números con filas y columnas. Una matriz m × n tiene m filas y n columnas.

Para **multiplicar** A (m × n) por B (n × p), las columnas de A deben coincidir con las filas de B; el resultado es m × p y cada elemento (i, j) es el **producto punto** de la fila i de A y la columna j de B. La multiplicación **no es conmutativa**: A · B no suele ser igual a B · A. La **matriz identidad** (unos en la diagonal) no cambia lo que multiplica. La **transpuesta** intercambia filas y columnas.

Las matrices representan **transformaciones lineales**. Multiplicar un punto por una matriz lo rota, escala o refleja:

- Rotación de un ángulo θ: [[cos θ, −sen θ], [sen θ, cos θ]].
- Escalado: [[sx, 0], [0, sy]].

Componer transformaciones es multiplicar sus matrices. Así funcionan los gráficos 3D, los videojuegos y CSS `transform: matrix(...)`.

En una **red neuronal**, una capa entera es una multiplicación de matrices: las entradas de un lote por la matriz de pesos, más un sesgo, seguida de una activación. Las **GPU** tienen miles de núcleos sencillos diseñados para multiplicar matrices en paralelo; por eso dominan el entrenamiento de la IA. **NumPy** hace estas operaciones en C, con `A @ B`.
@sirve
Para gráficos, juegos, visión por computador, robótica y para entender por dentro el aprendizaje automático.
@porque
Escribir una transformación como matriz permite componer muchas en una sola y aplicarla a millones de puntos de golpe.
@como
Multiplicar dos matrices n × n con el algoritmo directo cuesta O(n³). Las bibliotecas optimizadas reorganizan el cálculo por bloques para aprovechar la caché y las instrucciones vectoriales de la CPU o la GPU.
@diario
Una receta multiplicada por el número de comensales de cada mesa: las filas son las mesas, las columnas los ingredientes; una multiplicación de matrices calcula la compra de todo el restaurante.
@codigo python
import math
def multiplicar(A, B): ## (i, j) = fila i de A · columna j de B.
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]
t = math.radians(90)
rotacion = [[math.cos(t), -math.sin(t)], [math.sin(t), math.cos(t)]] ## Matriz de rotación.
punto = [[1], [0]] ## Vector columna.
print([round(x[0], 4) for x in multiplicar(rotacion, punto)]) ## [0.0, 1.0]: girado 90 grados.
@guiado
En el editor libre con Python:
- Multiplica a mano dos matrices 2 × 2 y compruébalo con la función del ejemplo.
- Comprueba que A · B y B · A dan resultados distintos.
- Rota el punto (1, 0) 45, 90 y 180 grados.
- Compón una rotación de 30 grados con otra de 60 y comprueba que equivale a una de 90.
@solo
Escribe la matriz que escala al doble en x y a la mitad en y, aplícala a un cuadrado y dibuja el resultado.
@proyecto
Construye en el navegador un pequeño editor de figuras 2D que aplique rotación, escalado y traslación mediante matrices, con controles deslizantes y la matriz resultante visible.
@errores
- Multiplicar matrices de dimensiones incompatibles :: Las columnas de A deben coincidir con las filas de B.
- Suponer que A · B = B · A :: El orden importa.
- Usar grados en las funciones trigonométricas :: math.cos y math.sin usan radianes.
@terminos
- matrix :: matriz :: Tabla de números con filas y columnas.
- matrix multiplication :: multiplicación de matrices :: Productos punto de filas por columnas.
- identity matrix :: matriz identidad :: Matriz que no cambia lo que multiplica.
- linear transformation :: transformación lineal :: Rotación, escalado o reflexión expresada como matriz.
@resumen
- Dimensiones compatibles: (m × n) · (n × p) = m × p.
- Las matrices transforman puntos y se componen multiplicándolas.
- Las redes neuronales y las GPU giran en torno a la multiplicación de matrices.
@recursos
- Esencia del álgebra lineal, 3Blue1Brown :: https://www.3blue1brown.com/topics/linear-algebra
- NumPy para principiantes (en inglés) :: https://numpy.org/doc/stable/user/absolute_beginners.html
@quiz
? ¿Qué dimensión tiene el producto de una matriz 2 × 3 por una 3 × 4?
* 2 × 4
- 3 × 3
- 2 × 3
~ Filas de A por columnas de B.
? ¿Es conmutativa la multiplicación de matrices?
* No, en general A · B ≠ B · A
- Sí, siempre
- Solo con números enteros
~ El orden importa.
? ¿Por qué las GPU dominan el entrenamiento de IA?
* Porque multiplican matrices en paralelo con miles de núcleos
- Porque tienen más memoria de disco
- Porque usan Python
~ Una capa neuronal es una multiplicación de matrices.

@examen
? ¿Cuál es la norma del vector [3, 4]?
* 5
- 7
- 12
~ √(9 + 16).
? ¿Qué vale la similitud coseno de dos vectores con la misma dirección?
* 1
- 0
- −1
~ Ángulo cero.
? ¿Qué busca una base de datos vectorial?
* Los vectores más similares a uno dado
- Filas por clave primaria
- Archivos por nombre
~ Búsqueda por similitud.
? ¿Qué hace la matriz identidad?
* No cambia lo que multiplica
- Lo invierte
- Lo pone a cero
~ Es el «1» de las matrices.
? ¿Qué operación realiza una capa de una red neuronal?
* Una multiplicación de matrices más un sesgo y una activación
- Una ordenación
- Una búsqueda binaria
~ Por eso importa tanto el álgebra lineal.
