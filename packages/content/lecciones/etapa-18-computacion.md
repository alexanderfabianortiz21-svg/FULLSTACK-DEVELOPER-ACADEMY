=== la-maquina-por-dentro
# Bits, bytes y representación de datos | 50 | maquina-decimal-a-binario,maquina-complemento-a-dos,maquina-color-hexadecimal
@objetivos
- Convertir entre decimal, binario y hexadecimal
- Explicar cómo se guardan enteros, negativos, decimales y texto
- Reconocer los límites de cada representación
@explica
Una computadora solo distingue dos estados: hay corriente o no. Un **bit** es uno de esos estados, 0 o 1. Ocho bits forman un **byte**, que puede representar 256 valores (2⁸).

En **binario** cada posición vale el doble que la anterior: `1011` = 8 + 0 + 2 + 1 = 11. El **hexadecimal** (base 16, dígitos 0-9 y a-f) agrupa 4 bits por dígito: `ff` = `11111111` = 255. Por eso los colores CSS (`#ff0080`) y las direcciones de memoria se escriben en hexadecimal.

Cada tipo de dato es una convención sobre qué significan los bits:

- **Enteros sin signo**: binario directo. Con 8 bits, de 0 a 255.
- **Enteros con signo**: en **complemento a dos**. Con 8 bits, de -128 a 127; `-1` es `11111111`. Si te pasas del máximo, das la vuelta al mínimo: **desbordamiento** (*overflow*).
- **Decimales**: en **coma flotante** IEEE 754 (signo, exponente y mantisa). Por eso `0.1 + 0.2` da `0.30000000000000004`: 0,1 no tiene representación exacta en binario, como 1/3 no la tiene en decimal.
- **Texto**: cada carácter es un número según **Unicode**; **UTF-8** lo guarda en 1 a 4 bytes (la «ñ» ocupa 2 y un emoji, 4).
@sirve
Para entender errores que parecen magia: cálculos de dinero que no cuadran, textos con símbolos raros, contadores que se vuelven negativos.
@porque
Todo dato que manejas, desde una foto hasta tu saldo bancario, son bits interpretados. Quien entiende la representación sabe cuándo puede fallar.
@como
El procesador suma en binario con circuitos de puertas lógicas. El complemento a dos existe para que el mismo circuito sume positivos y negativos sin casos especiales: restar es sumar el complemento.
@diario
Las luces de una fila de bombillas: con 8 bombillas encendidas o apagadas puedes formar 256 combinaciones, y cada combinación significa lo que acordéis.
@codigo js
console.log((11).toString(2), parseInt("1011", 2)); ## "1011" y 11
console.log((255).toString(16), 0xff); ## "ff" y 255
console.log(0.1 + 0.2 === 0.3); ## false: 0,1 no es exacto en binario.
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); ## true: compara con tolerancia.
console.log(new TextEncoder().encode("ñ").length); ## 2 bytes en UTF-8.
console.log(Number.MAX_SAFE_INTEGER); ## 9007199254740991: el entero exacto más grande.
@guiado
Practica conversiones a mano y compruébalas en el editor libre.
- Convierte 13, 64 y 200 a binario dividiendo entre 2.
- Convierte 11111111 y 10000000 a decimal sumando potencias.
- Escribe el color rgb(16, 32, 48) en hexadecimal.
- Comprueba en el editor por qué 0.1 + 0.2 no es 0.3.
@solo
Explica por qué no se debe guardar dinero en coma flotante y propone dos alternativas.
@proyecto
Construye un conversor interactivo que muestre un número en decimal, binario, hexadecimal y complemento a dos de 8, 16 y 32 bits, con cada bit como un interruptor que se puede pulsar.
@errores
- Comparar decimales con === :: Compara con una tolerancia o usa enteros (céntimos).
- Guardar dinero en float :: Usa enteros en la unidad mínima o un tipo decimal.
- Contar caracteres con length en textos con emojis :: Usa [...texto].length para contar puntos de código.
@terminos
- bit :: bit :: Dígito binario, 0 o 1.
- byte :: byte :: Grupo de 8 bits.
- two's complement :: complemento a dos :: Forma de representar enteros negativos.
- floating point :: coma flotante :: Representación aproximada de números reales.
- overflow :: desbordamiento :: Resultado que no cabe en los bits disponibles.
@resumen
- Todo son bits; el tipo decide cómo se interpretan.
- Hexadecimal: 4 bits por dígito.
- Complemento a dos para negativos; coma flotante es aproximada.
@recursos
- Representación de números en coma flotante (en inglés) :: https://floating-point-gui.de/
- Unicode y UTF-8 en Wikipedia :: https://es.wikipedia.org/wiki/UTF-8
@quiz
? ¿Cuántos valores distintos caben en un byte?
* 256
- 8
- 255
~ 2 elevado a 8.
? ¿Por qué 0.1 + 0.2 no es exactamente 0.3?
* 0,1 no tiene representación exacta en binario
- Es un error de JavaScript
- Por el redondeo de la pantalla
~ Igual que 1/3 en decimal.
? ¿Cuál es el binario de 5?
* 101
- 110
- 011
~ 4 + 1.

# Procesador, memoria y compiladores | 50 | maquina-potencia-de-dos,maquina-pila-de-llamadas
@objetivos
- Describir cómo ejecuta instrucciones una CPU
- Distinguir registros, caché, RAM y disco, y la pila del montón
- Explicar qué hacen compiladores, intérpretes y JIT
@explica
La **CPU** repite sin parar un ciclo: **busca** una instrucción en memoria, la **decodifica** y la **ejecuta** (sumar, comparar, saltar, leer, escribir). Lo hace miles de millones de veces por segundo y con varios **núcleos** a la vez.

La memoria es una **jerarquía**: cuanto más rápida, más pequeña y cara.

- **Registros**: dentro de la CPU, un ciclo de reloj.
- **Caché** L1, L2, L3: unos pocos nanosegundos.
- **RAM**: unos 100 nanosegundos.
- **SSD**: decenas de microsegundos. **Red**: milisegundos.

Por eso recorrer un arreglo contiguo es mucho más rápido que saltar entre nodos dispersos: la caché carga bloques vecinos.

Cada programa usa dos zonas de memoria: la **pila** (*stack*), donde cada llamada a función guarda sus variables locales y se libera al volver, y el **montón** (*heap*), para datos de vida larga, liberados a mano (C) o por un **recolector de basura** (JavaScript, Python, Java).

Un **compilador** traduce todo el programa a código máquina antes de ejecutarlo (C, Rust, Go). Un **intérprete** lo traduce mientras lo ejecuta (Python). Los motores modernos de JavaScript usan **JIT**: interpretan al principio y compilan a código máquina las partes que más se repiten.
@sirve
Para escribir código que aprovecha la máquina y para entender errores de bajo nivel como el desbordamiento de pila o las fugas de memoria.
@porque
La diferencia entre leer de caché y de RAM es de 100 veces. Los programas rápidos no hacen menos trabajo: hacen el trabajo cerca de la CPU.
@como
Un compilador pasa por fases: análisis léxico (palabras), sintáctico (árbol de sintaxis), semántico (tipos), optimización y generación de código. TypeScript, Babel y ESLint también construyen ese árbol.
@diario
Tu escritorio (caché) frente a la estantería (RAM) y el archivo del sótano (disco): lo que usas a menudo lo dejas a mano.
@codigo js
function a() { b(); } ## Cada llamada apila un marco con sus variables.
function b() { c(); }
function c() { console.log(new Error().stack); } ## Muestra la pila: c, b, a.
a();
const infinita = () => infinita(); ## Sin caso base la pila se llena:
// infinita(); ## RangeError: Maximum call stack size exceeded.
@guiado
Explora la máquina desde el editor y el navegador.
- Ejecuta el ejemplo y lee la pila de llamadas que muestra el error.
- Escribe una recursión de profundidad 10 000 y observa si desborda.
- Abre el administrador de tareas y observa CPU, memoria y disco al abrir un programa.
- Busca en internet la latencia de L1, RAM y SSD y ordénalas en una tabla.
@solo
Compara el tiempo de sumar un arreglo de 10 millones de números recorriéndolo en orden y saltando posiciones al azar.
@proyecto
Escribe un intérprete de una calculadora: un analizador léxico que separe números y operadores, un analizador sintáctico que construya el árbol respetando la precedencia y un evaluador del árbol.
@errores
- Recursión sin límite :: Asegura un caso base o conviértela en un ciclo.
- Creer que el recolector de basura evita todas las fugas :: Referencias olvidadas (cachés, escuchadores de eventos) retienen memoria.
- Optimizar a ciegas :: Mide con un perfilador antes de cambiar código.
@terminos
- CPU :: unidad central de procesamiento :: Circuito que ejecuta instrucciones.
- cache :: memoria caché :: Memoria pequeña y muy rápida cerca de la CPU.
- call stack :: pila de llamadas :: Registro de las funciones en ejecución.
- garbage collector :: recolector de basura :: Libera memoria que ya no se usa.
- just-in-time compilation :: compilación justo a tiempo :: Compilar a código máquina durante la ejecución.
@resumen
- La CPU busca, decodifica y ejecuta.
- Jerarquía de memoria: registros, caché, RAM, disco.
- Pila para llamadas, montón para datos; compilador, intérprete o JIT.
@recursos
- Latencias que todo programador debería conocer (en inglés) :: https://gist.github.com/jboner/2841832
- Crafting Interpreters (en inglés, gratis) :: https://craftinginterpreters.com/
@quiz
? ¿Qué memoria es más rápida?
* Los registros de la CPU
- La RAM
- El SSD
~ Están dentro del procesador.
? ¿Dónde se guardan las variables locales de una función?
* En la pila
- En el disco
- En la caché siempre
~ Cada llamada apila un marco.
? ¿Qué hace un compilador JIT?
* Compila a código máquina las partes que más se ejecutan
- Traduce todo antes de ejecutar
- Solo interpreta
~ Combina interpretación y compilación.

@examen
? ¿Qué es un byte?
* 8 bits
- 4 bits
- 16 bits
~ Un byte son ocho bits.
? ¿Qué representa ff en hexadecimal?
* 255
- 16
- 1515
~ 15 × 16 + 15.
? ¿Cómo se representan los enteros negativos en casi todas las CPU?
* En complemento a dos
- Con un signo menos en texto
- En coma flotante
~ Permite sumar con el mismo circuito.
? ¿Qué error provoca una recursión sin caso base?
* Desbordamiento de pila
- Desbordamiento de entero
- Error de sintaxis
~ La pila se llena de marcos.
? ¿Qué traduce todo el programa a código máquina antes de ejecutar?
* Un compilador
- Un intérprete
- Un depurador
~ C, Rust y Go se compilan.

=== sistemas-operativos-y-concurrencia
# Procesos, hilos y planificación | 50 | so-planificador-round-robin,so-orden-de-compilacion
@objetivos
- Explicar qué hace un sistema operativo
- Distinguir proceso, hilo y tarea asíncrona
- Entender cómo se reparte la CPU
@explica
El **sistema operativo** (Windows, Linux, macOS, Android) administra el hardware para los programas: memoria, CPU, archivos, red y dispositivos. Los programas le piden servicios mediante **llamadas al sistema** (*system calls*): abrir un archivo, crear un proceso, enviar datos por la red.

- Un **proceso** es un programa en ejecución con su propia memoria aislada. Si un proceso falla, los demás siguen.
- Un **hilo** (*thread*) es una línea de ejecución dentro de un proceso. Los hilos de un proceso **comparten memoria**: se comunican rápido, pero pueden pisarse.
- Node.js ejecuta tu JavaScript en un solo hilo con un **bucle de eventos**: mientras espera la red o el disco, atiende otras tareas. Para cálculos pesados existen los *worker threads*.

El **planificador** decide qué hilo usa cada núcleo y durante cuánto tiempo. Con **round robin**, cada uno recibe un turno corto (*quantum*) y vuelve al final de la cola: así cientos de programas parecen ejecutarse a la vez. Los sistemas en tiempo real, como los de una nave, usan **prioridades** con plazos garantizados.

**Concurrencia** es gestionar varias tareas que avanzan intercaladas; **paralelismo** es ejecutarlas literalmente a la vez en varios núcleos.
@sirve
Para entender por qué una aplicación se congela, cómo escalar un servidor y cuándo usar procesos, hilos o asincronía.
@porque
Los procesadores ya no ganan velocidad por núcleo: ganan núcleos. El software rápido es el que reparte el trabajo.
@como
Al cambiar de hilo, el sistema operativo guarda los registros del hilo actual y carga los del siguiente: es el cambio de contexto. Es rápido pero no gratis, por eso miles de hilos rinden peor que un bucle de eventos para tareas que sobre todo esperan.
@diario
Un cocinero con varias ollas (concurrencia: un solo cocinero que alterna) frente a varios cocineros (paralelismo).
@codigo js
console.log("1: empieza"); ## El hilo principal ejecuta en orden.
setTimeout(() => console.log("3: el temporizador vuelve por el bucle de eventos"), 0);
Promise.resolve().then(() => console.log("2: las microtareas van antes")); ## Cola de microtareas.
console.log("1b: el código síncrono termina primero");
@guiado
Observa procesos e hilos en tu sistema.
- Abre el administrador de tareas (o top en Linux) y localiza los procesos de tu navegador.
- Comprueba que cada pestaña suele ser un proceso aparte.
- Ejecuta el ejemplo y explica el orden de los mensajes.
- Simula round robin en papel con tres tareas de duración 3, 1 y 2 y quantum 1.
@solo
Explica qué ocurre con la interfaz de una página si ejecutas un ciclo de 5 segundos en el hilo principal, y cómo lo evitarías.
@proyecto
Mueve un cálculo pesado de una página (por ejemplo, buscar números primos) a un Web Worker y muestra una barra de progreso mientras la interfaz sigue respondiendo.
@errores
- Bloquear el hilo principal :: Divide el trabajo o muévelo a un worker.
- Crear un hilo por petición sin límite :: Usa un grupo de hilos o asincronía.
- Confundir concurrencia con paralelismo :: Concurrencia es intercalar; paralelismo, a la vez.
@terminos
- operating system :: sistema operativo :: Software que administra el hardware.
- process :: proceso :: Programa en ejecución con memoria propia.
- thread :: hilo :: Línea de ejecución que comparte memoria con otras del mismo proceso.
- scheduler :: planificador :: Decide qué se ejecuta y cuándo.
- context switch :: cambio de contexto :: Paso de la CPU de un hilo a otro.
@resumen
- El sistema operativo administra y aísla.
- Procesos aislados, hilos que comparten memoria, bucle de eventos para esperar.
- El planificador reparte la CPU por turnos o prioridades.
@recursos
- Operating Systems: Three Easy Pieces (en inglés, gratis) :: https://pages.cs.wisc.edu/~remzi/OSTEP/
- El bucle de eventos de Node.js :: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
@quiz
? ¿Qué comparten los hilos de un mismo proceso?
* La memoria
- Nada
- Solo los archivos abiertos
~ Por eso pueden pisarse.
? ¿Qué es el paralelismo?
* Ejecutar tareas a la vez en varios núcleos
- Alternar tareas en un solo núcleo
- Esperar respuestas de red
~ Literalmente al mismo tiempo.
? ¿Qué hace round robin?
* Da a cada tarea un turno corto por orden
- Ejecuta siempre la más corta
- Ejecuta una tarea hasta terminar
~ Turnos iguales en cola.

# Condiciones de carrera e interbloqueos | 55 | so-condicion-de-carrera,so-detectar-interbloqueo
@objetivos
- Reconocer una condición de carrera
- Proteger secciones críticas con exclusión mutua y operaciones atómicas
- Detectar y prevenir interbloqueos
@explica
Una **condición de carrera** ocurre cuando el resultado depende del orden en que se intercalan tareas concurrentes. El ejemplo clásico: dos hilos hacen `contador = contador + 1`. Cada uno **lee**, **suma** y **escribe**; si ambos leen antes de que el otro escriba, se pierde un incremento.

No es solo un problema de hilos: dos peticiones HTTP que leen un saldo, restan y guardan pueden dejar un saldo incorrecto. Es la misma carrera en una base de datos.

Las defensas:

- **Exclusión mutua** (*mutex*, cerrojo): solo una tarea a la vez entra en la **sección crítica**.
- **Operaciones atómicas**: indivisibles por diseño (`UPDATE cuentas SET saldo = saldo - 10 WHERE ...` en una sola sentencia, `Atomics.add` en JavaScript).
- **Transacciones** con el nivel de aislamiento adecuado, o bloqueo optimista con un número de versión.
- **No compartir**: pasar mensajes en lugar de memoria compartida.

Un **interbloqueo** (*deadlock*) ocurre cuando varias tareas se esperan en círculo: A tiene el recurso 1 y espera el 2; B tiene el 2 y espera el 1. Se previene, entre otras formas, **pidiendo los recursos siempre en el mismo orden** o con tiempos de espera máximos. Las bases de datos lo detectan buscando ciclos en el grafo de espera y abortan una transacción.
@sirve
Para que tus sistemas no pierdan dinero, inventario ni datos cuando muchos usuarios actúan a la vez.
@porque
Los errores de concurrencia son los más difíciles: no se reproducen siempre, aparecen solo con carga real y pasan las pruebas normales.
@como
Un mutex se apoya en instrucciones atómicas de la CPU (como compare-and-swap) que leen y escriben una posición de memoria en un solo paso indivisible, aunque haya varios núcleos.
@diario
Dos personas compran por internet la última entrada del concierto al mismo tiempo: si el sistema no protege la compra, ambas pagan y solo hay un asiento.
@codigo js
let saldo = 100;
async function retirar(cantidad) { ## Versión con carrera:
  const actual = saldo; ## 1. Lee.
  await new Promise((r) => setTimeout(r, 10)); ## 2. Espera (otra tarea se cuela aquí).
  saldo = actual - cantidad; ## 3. Escribe un valor basado en un dato viejo.
}
await Promise.all([retirar(30), retirar(50)]);
console.log(saldo); ## 50, no 20: se perdió una retirada.
@guiado
Reproduce y arregla la carrera del ejemplo.
- Ejecuta el código en el editor libre y comprueba el saldo incorrecto.
- Cambia retirar para que lea y escriba sin un await en medio.
- Escribe la versión SQL atómica de la retirada con UPDATE y una condición de saldo suficiente.
- Dibuja el grafo de espera de dos transacciones en interbloqueo.
@solo
Busca en tus proyectos un lugar donde se lea un valor, se calcule y se guarde en pasos separados, y protégelo.
@proyecto
Construye una API de reservas de asientos que soporte 100 peticiones simultáneas por el mismo asiento sin venderlo dos veces, y demuéstralo con una prueba de carga.
@errores
- Leer, calcular y guardar en pasos separados :: Usa una operación atómica o una transacción.
- Pedir cerrojos en distinto orden en distintas partes del código :: Fija un orden global.
- Probar la concurrencia una sola vez :: Repite con carga y aleatoriedad.
@terminos
- race condition :: condición de carrera :: Resultado que depende del orden de ejecución.
- mutex :: exclusión mutua :: Cerrojo que deja pasar a una tarea a la vez.
- atomic operation :: operación atómica :: Operación indivisible.
- deadlock :: interbloqueo :: Tareas que se esperan en círculo.
- critical section :: sección crítica :: Código que accede a datos compartidos.
@resumen
- Leer, modificar y escribir no es atómico.
- Mutex, operaciones atómicas, transacciones o no compartir.
- Interbloqueo: ciclo de esperas; se previene con un orden fijo.
@recursos
- Concurrencia en el libro OSTEP (en inglés) :: https://pages.cs.wisc.edu/~remzi/OSTEP/
- Bloqueos en PostgreSQL :: https://www.postgresql.org/docs/current/explicit-locking.html
@quiz
? ¿Qué causa una condición de carrera?
* Tareas concurrentes que intercalan lectura y escritura de un dato compartido
- Un ciclo infinito
- Un error de sintaxis
~ El orden decide el resultado.
? ¿Cómo se previene un interbloqueo?
* Pidiendo los recursos siempre en el mismo orden
- Usando más hilos
- Quitando las transacciones
~ Rompe el ciclo de esperas.
? ¿Qué garantiza una operación atómica?
* Que se ejecuta de forma indivisible
- Que es más rápida
- Que no usa memoria
~ Nadie puede colarse a mitad.

@examen
? ¿Qué es un proceso?
* Un programa en ejecución con su propia memoria
- Un hilo del navegador
- Un archivo ejecutable en disco
~ Está aislado de los demás.
? ¿Qué es la concurrencia?
* Gestionar varias tareas que avanzan intercaladas
- Ejecutar siempre en varios núcleos
- Repetir una tarea
~ Intercalar no exige paralelismo.
? ¿Qué protege un mutex?
* Una sección crítica de accesos simultáneos
- La memoria de la caché
- El disco duro
~ Deja pasar de una en una.
? ¿Cómo detectan las bases de datos un interbloqueo?
* Buscando ciclos en el grafo de espera
- Con un temporizador aleatorio solamente
- No pueden detectarlo
~ Un ciclo indica espera circular.
? ¿Qué hace Node.js mientras espera la red?
* Atiende otras tareas con el bucle de eventos
- Bloquea el proceso
- Crea un proceso nuevo por petición
~ La espera no ocupa el hilo.

=== redes-a-fondo
# El modelo TCP/IP y las direcciones | 50 | redes-misma-subred,redes-analizar-url
@objetivos
- Describir las capas de TCP/IP
- Entender direcciones IPv4 e IPv6, subredes, NAT y puertos
- Seguir el viaje completo de una petición
@explica
Internet funciona por **capas**; cada una resuelve un problema y se apoya en la de abajo:

- **Enlace** (Ethernet, Wi-Fi): llevar datos al siguiente equipo de la red local.
- **Red** (IP): llevar **paquetes** de una dirección IP a otra a través de muchos routers.
- **Transporte** (TCP, UDP): entregar los datos a la aplicación correcta, identificada por el **puerto**.
- **Aplicación** (HTTP, DNS, SMTP): lo que entienden los programas.

Una dirección **IPv4** son 32 bits escritos en cuatro números (`192.168.1.10`); solo hay unos 4300 millones, por eso existe **IPv6** (128 bits). Una **subred** se indica con un prefijo: `192.168.1.0/24` significa que los primeros 24 bits identifican la red y los 8 restantes, el equipo. El **NAT** de tu router permite que muchos equipos privados compartan una IP pública.

El viaje de `https://ejemplo.com/a`: el navegador separa la URL, el **DNS** traduce el nombre a una IP, se abre una conexión **TCP** al puerto 443, se negocia **TLS** para cifrar, se envía la petición **HTTP** y la respuesta vuelve por el mismo camino, troceada en paquetes.
@sirve
Para depurar problemas de red, configurar servidores y entender la latencia y la seguridad de tus aplicaciones.
@porque
Cada capa ignora los detalles de las demás: por eso HTTP funciona igual por Wi-Fi, fibra o satélite.
@como
Cada router mira la dirección de destino de un paquete, la compara con su tabla de rutas por el prefijo más largo y lo reenvía al siguiente salto. Ningún router conoce el camino completo.
@diario
Enviar una carta: escribes el contenido (aplicación), indicas el destinatario dentro del edificio (puerto), la dirección postal (IP) y el cartero de tu barrio la lleva a la primera oficina (enlace).
@codigo text
$ nslookup ejemplo.com ## DNS: nombre → dirección IP.
$ ping ejemplo.com ## ¿Responde? ¿Cuánta latencia hay?
$ tracert ejemplo.com ## Windows (traceroute en Linux): cada router del camino.
$ curl -v https://ejemplo.com ## Muestra la conexión TCP, TLS y la conversación HTTP.
@guiado
En la terminal de tu computadora:
- Consulta tu IP local con ipconfig (Windows) o ip a (Linux).
- Resuelve un dominio con nslookup.
- Usa tracert o traceroute y cuenta los saltos hasta un sitio lejano.
- Ejecuta curl -v contra una web y localiza el apretón de manos TLS y las cabeceras.
@solo
Calcula cuántos equipos caben en una red /24, /16 y /28 y explica por qué se restan dos direcciones.
@proyecto
Construye con Node.js un servidor TCP de chat (módulo net) al que se conecten varios clientes desde la terminal, y después la misma idea con WebSockets en el navegador.
@errores
- Confundir IP y dominio :: El DNS traduce el dominio a una IP.
- Abrir puertos sin necesidad :: Expón solo los que usa tu servicio.
- Creer que una IP privada es accesible desde internet :: Las 192.168.x.x, 10.x.x.x y 172.16-31.x.x son privadas.
@terminos
- packet :: paquete :: Fragmento de datos con sus direcciones.
- subnet :: subred :: Rango de direcciones con el mismo prefijo.
- port :: puerto :: Número que identifica la aplicación dentro de un equipo.
- NAT :: traducción de direcciones :: Permite compartir una IP pública.
- router :: enrutador :: Equipo que reenvía paquetes entre redes.
@resumen
- Capas: enlace, red, transporte y aplicación.
- IP localiza el equipo, el puerto la aplicación.
- DNS, TCP, TLS y HTTP en cada visita a una web.
@recursos
- Cómo funciona internet (MDN) :: https://developer.mozilla.org/es/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work
- High Performance Browser Networking (en inglés, gratis) :: https://hpbn.co/
@quiz
? ¿Qué identifica un puerto?
* La aplicación dentro de un equipo
- El equipo en internet
- El tipo de cable
~ La IP identifica el equipo.
? ¿Qué significa /24 en 192.168.1.0/24?
* Que los primeros 24 bits identifican la red
- Que hay 24 equipos
- Que es la red número 24
~ Los 8 bits restantes son para equipos.
? ¿Qué capa lleva paquetes entre redes?
* La capa de red (IP)
- La capa de aplicación
- La capa de transporte
~ IP enruta entre redes.

# TCP, UDP, TLS y HTTP moderno | 55 | redes-reintento-exponencial,redes-cabeceras-http
@objetivos
- Comparar TCP y UDP
- Explicar cómo TLS protege la conexión
- Conocer las mejoras de HTTP/2 y HTTP/3 y cómo reducir la latencia
@explica
**TCP** ofrece una conexión **fiable y ordenada**: empieza con un saludo de tres pasos (SYN, SYN-ACK, ACK), numera los datos, confirma lo recibido y **retransmite** lo perdido, con esperas que crecen. También controla la congestión para no saturar la red.

**UDP** envía datagramas sin conexión, sin confirmación ni orden: es más rápido y se usa cuando un dato tardío no sirve (videollamadas, juegos, DNS).

**TLS** cifra la conexión. En el saludo TLS el servidor presenta un **certificado** firmado por una autoridad en la que confía el navegador; ambos acuerdan claves de sesión con criptografía asimétrica y después cifran con criptografía simétrica, mucho más rápida.

**HTTP/1.1** envía texto y atiende una petición a la vez por conexión. **HTTP/2** es binario, comprime cabeceras y **multiplexa** muchas peticiones por una conexión. **HTTP/3** funciona sobre **QUIC**, un protocolo sobre UDP que integra TLS y evita que un paquete perdido detenga todas las peticiones.

La **latencia** está limitada por la física: la luz en fibra tarda unos 70 ms en ir y volver entre Europa y América. Por eso se usan CDN cercanas, se reducen idas y vueltas y se reutilizan conexiones.
@sirve
Para elegir protocolos, entender los tiempos de carga y diseñar clientes robustos ante redes que fallan.
@porque
En redes, todo puede fallar: paquetes perdidos, duplicados o desordenados. TCP y los reintentos con espera exponencial convierten una red poco fiable en un servicio fiable.
@como
La espera exponencial con variación aleatoria (jitter) evita que miles de clientes reintenten exactamente a la vez después de una caída, lo que volvería a tumbar el servidor.
@diario
TCP es una llamada telefónica (se establece, se confirma lo que se oye, se repite lo que se corta). UDP son postales: rápidas, pero alguna se pierde.
@codigo js
async function conReintentos(fn, intentos = 4, base = 200) {
  for (let i = 0; i < intentos; i++) {
    try { return await fn(); } ## Éxito: devuelve.
    catch (e) {
      if (i === intentos - 1) throw e; ## Último intento: propaga.
      const espera = base * 2 ** i + Math.random() * 100; ## Exponencial con jitter.
      await new Promise((r) => setTimeout(r, espera));
    }
  }
}
@guiado
Observa los protocolos en tu navegador.
- Abre las herramientas de desarrollo, pestaña Red, y activa la columna Protocolo.
- Carga una web grande y busca peticiones h2 y h3.
- Pulsa el candado de la barra de direcciones y examina el certificado.
- Mira la columna Tiempo y localiza cuánto tarda la conexión frente a la descarga.
@solo
Explica por qué un juego en línea usa UDP y una transferencia bancaria usa TCP.
@proyecto
Mide el tiempo de carga de una página propia, aplica tres mejoras (CDN, compresión y reutilización de conexiones o precarga) y documenta el antes y el después.
@errores
- Reintentar sin espera ni límite :: Usa espera exponencial, jitter y un máximo.
- Reintentar operaciones que no son idempotentes :: Usa claves de idempotencia antes de reintentar un pago.
- Ignorar la latencia en el diseño :: Agrupa peticiones y reduce idas y vueltas.
@terminos
- handshake :: apretón de manos :: Intercambio inicial para establecer una conexión.
- retransmission :: retransmisión :: Volver a enviar datos perdidos.
- certificate :: certificado :: Documento firmado que prueba la identidad de un servidor.
- multiplexing :: multiplexación :: Varias peticiones por una misma conexión.
- latency :: latencia :: Tiempo que tarda un dato en llegar.
@resumen
- TCP fiable y ordenado; UDP rápido sin garantías.
- TLS: certificado, claves acordadas y cifrado simétrico.
- HTTP/2 multiplexa; HTTP/3 corre sobre QUIC.
@recursos
- HTTP en MDN :: https://developer.mozilla.org/es/docs/Web/HTTP
- High Performance Browser Networking (en inglés) :: https://hpbn.co/
@quiz
? ¿Qué protocolo retransmite los datos perdidos?
* TCP
- UDP
- IP
~ TCP confirma y retransmite.
? ¿Sobre qué funciona HTTP/3?
* Sobre QUIC, que usa UDP
- Sobre TCP
- Sobre FTP
~ QUIC integra TLS sobre UDP.
? ¿Para qué sirve el jitter en los reintentos?
* Para que los clientes no reintenten todos a la vez
- Para cifrar
- Para comprimir
~ Reparte los reintentos en el tiempo.

@examen
? ¿Qué traduce un nombre de dominio a una dirección IP?
* El DNS
- TCP
- TLS
~ Es la guía telefónica de internet.
? ¿Qué protocolo se usa en videollamadas por su baja latencia?
* UDP
- TCP
- SMTP
~ Un dato tardío no sirve.
? ¿Qué presenta el servidor en el saludo TLS?
* Un certificado firmado
- Su contraseña
- Su dirección MAC
~ Prueba su identidad.
? ¿Qué mejora principal trajo HTTP/2?
* Multiplexar varias peticiones en una conexión
- Usar texto plano
- Eliminar las cabeceras
~ Muchas peticiones en paralelo por una conexión.
? ¿Qué número identifica la aplicación de destino?
* El puerto
- La IP
- La máscara
~ 443 para HTTPS, por ejemplo.
