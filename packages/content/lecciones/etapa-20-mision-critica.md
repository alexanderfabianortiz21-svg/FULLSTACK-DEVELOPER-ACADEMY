=== codigo-confiable
# Las reglas del Poder de 10 | 55 | confiable-ciclo-con-limite-fijo,confiable-suma-saturada
@objetivos
- Conocer las diez reglas de código seguro del JPL de la NASA
- Entender por qué cada regla hace el código verificable
- Aplicar su espíritu en lenguajes modernos
@explica
En 2006 Gerard J. Holzmann, del Laboratorio de Software Fiable del **JPL** (el centro de la NASA que opera las sondas a Marte), publicó *The Power of 10: Rules for Developing Safety-Critical Code*. Son diez reglas para C pensadas para que el código sea **analizable por herramientas** y por personas:

1. **Flujo de control simple**: sin `goto` ni recursión.
2. **Todo ciclo tiene un límite superior fijo** que una herramienta pueda demostrar.
3. **Sin memoria dinámica** después de la inicialización: toda la memoria se reserva al arrancar.
4. **Funciones cortas**: que quepan en una hoja impresa, unas 60 líneas.
5. **Al menos dos aserciones por función** de media, que comprueban lo que «no puede pasar».
6. **Datos en el ámbito más pequeño** posible.
7. **Comprobar el valor de retorno** de toda función y la validez de todos los parámetros.
8. **Uso limitado del preprocesador**.
9. **Punteros restringidos**: un solo nivel de indirección y sin punteros a funciones.
10. **Compilar con todas las advertencias activadas** y cero advertencias, y pasar analizadores estáticos a diario.

La idea común: **si una herramienta no puede demostrar que el código termina, no se queda sin memoria y no usa datos inválidos, el código no vuela**. En JavaScript o Python no controlas la memoria igual, pero el espíritu se aplica: ciclos con límite, funciones pequeñas, validar todo, cero advertencias del linter y del compilador de tipos.
@sirve
Para escribir software en el que fallar no es una opción: aviones, sondas, dispositivos médicos, frenos, centrales eléctricas, y también pagos y sistemas de los que dependen millones de personas.
@porque
Una sonda a 200 millones de kilómetros no se puede reiniciar con un clic. Las reglas eliminan las fuentes de error más difíciles de detectar: ciclos que no terminan, memoria que se agota tras semanas y punteros inválidos.
@como
Las herramientas de análisis estático recorren todos los caminos posibles del programa. Sin recursión ni memoria dinámica y con ciclos acotados, el número de estados es finito y se puede verificar; con ellos, el problema se vuelve indecidible.
@diario
Un piloto usa una lista de comprobación antes de despegar aunque haya volado mil veces. Las reglas no suponen que seas descuidado: suponen que eres humano.
@codigo js
const MAX_REINTENTOS = 5; ## Regla 2: límite fijo y con nombre.
function leerSensor(sensor) {
  console.assert(sensor != null, "sensor requerido"); ## Regla 5: aserciones.
  for (let i = 0; i < MAX_REINTENTOS; i++) { ## Nunca while (true).
    const r = sensor.leer();
    if (r.ok) return r.valor; ## Regla 7: se comprueba cada resultado.
  }
  return null; ## El fallo es un resultado previsto, no una sorpresa.
}
@guiado
Audita una función tuya con las diez reglas.
- Elige una función de más de 30 líneas de un proyecto propio.
- Marca cada ciclo y escribe cuál es su límite superior.
- Añade validaciones de parámetros y al menos dos aserciones.
- Activa todas las advertencias de ESLint y TypeScript (strict) y deja cero.
@solo
Reescribe una función recursiva tuya como un ciclo con límite fijo y explica qué ocurre si se alcanza el límite.
@proyecto
Escribe la guía de estilo de código seguro de tu equipo adaptando las diez reglas a JavaScript o Python, con reglas de ESLint o Ruff que las comprueben automáticamente en la integración continua.
@errores
- Ciclos while (true) esperando una condición externa :: Pon un número máximo de iteraciones o un tiempo límite.
- Ignorar el valor devuelto por una función :: Comprueba cada resultado y decide qué hacer si falla.
- Tolerar advertencias «inofensivas» :: Cero advertencias: si no, las importantes se pierden entre el ruido.
@terminos
- safety-critical :: crítico para la seguridad :: Cuyo fallo puede causar daños graves.
- assertion :: aserción :: Comprobación de algo que debe ser siempre cierto.
- static analysis :: análisis estático :: Examinar el código sin ejecutarlo.
- upper bound :: límite superior :: Máximo número de iteraciones garantizado.
@resumen
- Diez reglas para que el código sea verificable.
- Ciclos acotados, sin memoria dinámica, funciones cortas, aserciones, cero advertencias.
- El espíritu se aplica a cualquier lenguaje.
@recursos
- The Power of 10, artículo original (en inglés) :: https://spinroot.com/gerard/pdf/P10.pdf
@quiz
? ¿Qué exige la regla 2 del Poder de 10?
* Que todo ciclo tenga un límite superior fijo
- Que no haya ciclos
- Que los ciclos usen while
~ Así se demuestra que terminan.
? ¿Por qué se prohíbe la memoria dinámica tras la inicialización?
* Para que el programa no se quede sin memoria ni la fragmente durante la misión
- Porque es lenta
- Porque C no la tiene
~ La memoria se reserva al arrancar.
? ¿Cuántas advertencias del compilador se toleran?
* Cero
- Hasta diez
- Las que no sean errores
~ Las advertencias esconden problemas reales.

# Programación defensiva y redundancia | 55 | confiable-validar-lectura-de-sensor,confiable-votacion-triple
@objetivos
- Validar toda entrada y fallar de forma segura
- Diseñar con redundancia y votación
- Aprender de fallos reales del software espacial
@explica
La **programación defensiva** asume que todo puede llegar mal: parámetros, sensores, red, otros módulos. Cada frontera valida tipos, rangos y **unidades**. Ante un dato imposible el sistema pasa a un **estado seguro** conocido en lugar de continuar con basura: un horno se apaga, una sonda entra en **modo seguro**, apunta sus paneles al Sol y espera instrucciones.

Fallos que enseñan:

- **Ariane 5, vuelo 501 (1996)**: se reutilizó software del Ariane 4. Una velocidad horizontal mayor no cabía al convertir un número de 64 bits a un entero de 16 bits; el desbordamiento apagó los sistemas de navegación y el cohete se destruyó a los 37 segundos.
- **Mars Climate Orbiter (1999)**: un programa de tierra entregaba datos en unidades imperiales y otro los esperaba en el sistema métrico. La sonda entró demasiado baja en la atmósfera de Marte.
- **Apolo 11 (1969)**: durante el alunizaje el ordenador se sobrecargó (alarmas 1202 y 1201). El software diseñado por el equipo de Margaret Hamilton en el MIT descartó tareas de baja prioridad y siguió atendiendo las críticas. La misión continuó.

La **redundancia** evita el punto único de fallo: varios sensores, varios ordenadores. Con **redundancia modular triple** (TMR) tres unidades calculan lo mismo y se **vota**: una averiada queda en minoría. El transbordador espacial llevaba además un sistema de respaldo con software escrito por **otro equipo**, para que un mismo error de diseño no afectara a ambos.
@sirve
Para que tus sistemas detecten los datos imposibles en la frontera y sigan funcionando cuando una parte falla.
@porque
El software crítico no falla por errores exóticos, sino por suposiciones: que la unidad era la misma, que el número cabía, que el módulo reutilizado servía en el nuevo contexto.
@como
Fallar de forma segura exige diseñar el estado seguro antes que nada: qué hace el sistema cuando no sabe qué hacer. Ese camino se prueba tanto como el normal.
@diario
Un ascensor con freno de emergencia: si se corta el cable, no intenta adivinar; se bloquea en el sitio.
@codigo js
function velocidadEnMs(lectura) { ## Frontera: todo se valida aquí.
  if (typeof lectura?.valor !== "number" || !Number.isFinite(lectura.valor)) throw new TypeError("Lectura no numérica");
  const factor = { "m/s": 1, "km/h": 1 / 3.6 }[lectura.unidad]; ## Unidades explícitas.
  if (factor === undefined) throw new RangeError(`Unidad desconocida: ${lectura.unidad}`);
  return lectura.valor * factor; ## Dentro del sistema, una sola unidad.
}
const votar = (a, b, c) => [a, b, c].sort((x, y) => x - y)[1]; ## La mediana descarta el valor extremo.
@guiado
Aplica programación defensiva a una API tuya.
- Lista todas las entradas externas: cuerpo, parámetros, cabeceras, variables de entorno.
- Valida cada una con un esquema (por ejemplo, con Zod) en la frontera.
- Define qué responde la API ante un dato inválido.
- Añade nombres de unidad a todas las variables físicas o monetarias (precioCentimos, tiempoMs).
@solo
Lee el informe del fallo del Ariane 5 o del Mars Climate Orbiter y escribe qué práctica de esta lección lo habría evitado.
@proyecto
Simula el ordenador de a bordo de un dron: tres sensores de altitud con ruido y fallos aleatorios, votación, detección del sensor averiado, modo seguro de aterrizaje y un registro de eventos, con pruebas para cada fallo.
@errores
- Validar en el interior en vez de en la frontera :: Valida al entrar y trabaja con datos ya confiables.
- Números sin unidad en el nombre :: Llama a las variables tiempoMs, distanciaM, precioCentimos.
- Reutilizar código en un contexto nuevo sin revisar sus supuestos :: Revisa rangos y límites del nuevo uso.
@terminos
- defensive programming :: programación defensiva :: Desconfiar de toda entrada y validarla.
- fail-safe :: a prueba de fallos :: Que ante un fallo pasa a un estado seguro.
- redundancy :: redundancia :: Duplicar componentes para tolerar fallos.
- triple modular redundancy :: redundancia modular triple :: Tres unidades y votación por mayoría.
- single point of failure :: punto único de fallo :: Componente cuyo fallo detiene todo.
@resumen
- Valida tipos, rangos y unidades en cada frontera.
- Diseña el estado seguro y pruébalo.
- Redundancia y votación eliminan el punto único de fallo.
@recursos
- Informe del fallo del Ariane 5 (en inglés) :: https://www-users.cse.umn.edu/~arnold/disasters/ariane5rep.html
- Margaret Hamilton y el software del Apolo :: https://es.wikipedia.org/wiki/Margaret_Hamilton_(cient%C3%ADfica)
@quiz
? ¿Qué causó la pérdida del Mars Climate Orbiter?
* Una mezcla de unidades imperiales y métricas entre dos programas
- Un virus informático
- Una tormenta solar
~ Las unidades no se validaron.
? ¿Qué hace un sistema a prueba de fallos ante un dato imposible?
* Pasa a un estado seguro conocido
- Continúa con el último valor
- Elige un valor al azar
~ Mejor detenerse de forma segura que adivinar.
? ¿Para qué sirve la redundancia modular triple?
* Para que una unidad averiada quede en minoría al votar
- Para ir tres veces más rápido
- Para ahorrar energía
~ La mayoría decide.

@examen
? ¿Quién publicó las reglas del Poder de 10?
* Gerard J. Holzmann, del JPL de la NASA
- Linus Torvalds
- La empresa Microsoft
~ Laboratorio de Software Fiable del JPL.
? ¿Qué provocó la destrucción del Ariane 5 en 1996?
* Un desbordamiento al convertir un número de 64 bits a 16 bits
- Un fallo del motor
- Un error de unidades
~ Software reutilizado sin revisar sus límites.
? ¿Qué hizo el software del Apolo 11 ante la sobrecarga?
* Descartó tareas de baja prioridad y mantuvo las críticas
- Se reinició del todo y abortó
- Ignoró las alarmas
~ Planificación por prioridades.
? ¿Dónde conviene validar los datos?
* En la frontera por donde entran al sistema
- Solo en la base de datos
- En la interfaz únicamente
~ Después se trabaja con datos confiables.
? ¿Qué es un punto único de fallo?
* Un componente cuyo fallo detiene todo el sistema
- Un error de sintaxis
- Una prueba que falla
~ La redundancia lo elimina.

=== verificacion-y-validacion
# Pruebas rigurosas: límites, propiedades y cobertura | 55 | vyv-casos-limite,vyv-propiedad-de-ordenamiento,vyv-tabla-de-verdad
@objetivos
- Diferenciar verificación y validación
- Diseñar casos con particiones de equivalencia y valores límite
- Usar pruebas basadas en propiedades y entender la cobertura MC/DC
@explica
**Verificación**: ¿construimos el producto **correctamente** (cumple su especificación)? **Validación**: ¿construimos el producto **correcto** (resuelve la necesidad real)? Hacen falta ambas.

Diseñar casos de prueba es una técnica, no intuición:

- **Particiones de equivalencia**: divide las entradas en grupos que se comportan igual (edad válida, menor, mayor) y prueba uno de cada.
- **Valores límite**: los errores viven en los bordes. Si el rango es 1 a 100, prueba 0, 1, 2, 99, 100 y 101.
- **Pruebas basadas en propiedades**: en lugar de ejemplos, declara **propiedades** que deben cumplirse siempre («ordenar dos veces da lo mismo que una», «la salida tiene los mismos elementos que la entrada») y una herramienta (fast-check en JavaScript, Hypothesis en Python) genera miles de entradas aleatorias y, si alguna falla, la **reduce** al caso mínimo.

La **cobertura** mide qué se ejecutó. Cobertura de líneas o de ramas es un mínimo, no una garantía. En aviónica la norma **DO-178C** exige para el software más crítico (nivel A) cobertura **MC/DC** (*Modified Condition/Decision Coverage*): demostrar que **cada condición** de cada decisión **cambia por sí sola** el resultado. Para `if (a && b)` hacen falta los casos (V, V), (F, V) y (V, F).

La NASA clasifica su software por criticidad (clases A a E en su norma NPR 7150.2) y exige más rigor de verificación cuanto más crítico es.
@sirve
Para encontrar los errores antes que los usuarios, con pocas pruebas bien elegidas en lugar de muchas al azar.
@porque
Las pruebas con ejemplos solo comprueban lo que se te ocurrió. Las propiedades y los límites encuentran lo que no se te ocurrió.
@como
Un generador de propiedades crea entradas aleatorias crecientes en tamaño; al encontrar un fallo, intenta versiones más pequeñas (menos elementos, números menores) hasta dar con el contraejemplo mínimo que todavía falla.
@diario
Para comprobar una báscula no pesas cien veces lo mismo: pruebas vacía, con el peso mínimo, con el máximo y un poco más.
@codigo js
import fc from "fast-check"; ## Pruebas basadas en propiedades.
import { test, expect } from "vitest";
test("ordenar es idempotente y conserva los elementos", () => {
  fc.assert(fc.property(fc.array(fc.integer()), (arr) => { ## Mil arreglos aleatorios.
    const una = [...arr].sort((a, b) => a - b);
    expect([...una].sort((a, b) => a - b)).toEqual(una); ## Propiedad 1: idempotencia.
    expect(una.length).toBe(arr.length); ## Propiedad 2: misma cantidad.
  }));
});
@guiado
Diseña las pruebas de una función de descuentos por edad.
- Define las particiones: niños, adultos, mayores y edades inválidas.
- Escribe los valores límite de cada partición.
- Escribe una propiedad: el precio final nunca es negativo ni mayor que el original.
- Para la condición edad >= 65 && socio, escribe los casos MC/DC.
@solo
Añade fast-check o Hypothesis a un proyecto tuyo y escribe tres propiedades para una función existente. Anota si encontró algún fallo.
@proyecto
Lleva un módulo crítico de tu proyecto a cobertura de ramas del 100 %, con pruebas de valores límite y basadas en propiedades, y documenta en una matriz qué prueba verifica cada requisito (trazabilidad).
@errores
- Perseguir el número de cobertura :: La cobertura dice qué se ejecutó, no qué se comprobó.
- Probar solo el camino feliz :: Prueba límites, vacíos, nulos y errores.
- Pruebas que dependen del orden o de la hora :: Haz cada prueba independiente y fija el tiempo.
@terminos
- verification :: verificación :: Comprobar que se cumple la especificación.
- validation :: validación :: Comprobar que se resuelve la necesidad real.
- boundary value :: valor límite :: Entrada en el borde de un rango.
- property-based testing :: pruebas basadas en propiedades :: Comprobar invariantes con entradas generadas.
- MC/DC :: cobertura de condición/decisión modificada :: Cada condición cambia el resultado por sí sola.
@resumen
- Verificar es construir bien; validar es construir lo correcto.
- Particiones y valores límite eligen los casos.
- Las propiedades encuentran lo inesperado; MC/DC es el estándar aeronáutico.
@recursos
- fast-check :: https://fast-check.dev/
- Hypothesis para Python :: https://hypothesis.readthedocs.io/
- NPR 7150.2, requisitos de ingeniería de software de la NASA (en inglés) :: https://nodis3.gsfc.nasa.gov/displayDir.cfm?t=NPR&c=7150&s=2D
@quiz
? ¿Qué pregunta responde la validación?
* ¿Construimos el producto correcto?
- ¿El código compila?
- ¿Las pruebas son rápidas?
~ La verificación pregunta si se construyó correctamente.
? Si el rango válido es 1 a 100, ¿qué valores límite pruebas?
* 0, 1, 2, 99, 100 y 101
- Solo 50
- 1 y 100
~ Justo dentro y justo fuera de cada borde.
? ¿Qué exige MC/DC?
* Que cada condición cambie por sí sola el resultado de la decisión
- Ejecutar cada línea una vez
- Probar con datos reales
~ Es el nivel más exigente de DO-178C.

# Análisis estático, métodos formales y revisión | 55 | vyv-revision-automatica
@objetivos
- Usar el análisis estático como primera línea de defensa
- Entender qué aportan los métodos formales y la verificación de modelos
- Revisar código de forma sistemática
@explica
El **análisis estático** examina el código sin ejecutarlo. Va desde lo sencillo (ESLint, Ruff, el compilador de TypeScript en modo `strict`) hasta herramientas que demuestran la ausencia de clases enteras de errores (Coverity, CodeQL, Polyspace, Frama-C). Se ejecuta en cada cambio en la integración continua y **bloquea** la fusión si encuentra problemas.

Los **métodos formales** describen el sistema con matemáticas y **demuestran** propiedades en lugar de probarlas con ejemplos:

- **Verificación de modelos** (*model checking*): se describe el sistema como una máquina de estados y una herramienta explora **todos** los estados posibles buscando violaciones. **SPIN**, creado por Holzmann, se ha usado para verificar software de vuelo de la NASA. **TLA+** lo usan Amazon Web Services y Microsoft para diseñar protocolos distribuidos y ha encontrado errores que ninguna prueba encontró.
- **Demostración de programas**: lenguajes como SPARK (Ada), Dafny o Lean demuestran que el código cumple su especificación.

La **revisión de código** sigue siendo de las técnicas que más errores encuentran. Bien hecha es sistemática: cambios pequeños, una lista de comprobación (entradas validadas, errores gestionados, pruebas incluidas, nombres claros, sin secretos), y tono respetuoso centrado en el código, no en la persona. En proyectos críticos se hace además la **verificación independiente** (IV&V): un equipo distinto del que lo construyó revisa y prueba. La NASA tiene un centro dedicado a ello.
@sirve
Para encontrar errores sin esperar a que ocurran y para asegurar los diseños más delicados, como protocolos de concurrencia o de consenso.
@porque
Las pruebas solo muestran la presencia de errores, nunca su ausencia (Edsger Dijkstra). El análisis estático y los métodos formales cubren todos los casos de una vez.
@como
Un verificador de modelos representa cada estado como un conjunto de valores de variables y explora las transiciones posibles, guardando los estados visitados. Si encuentra uno que viola la propiedad, devuelve la secuencia exacta de pasos que lleva a él.
@diario
Revisar los planos de un puente con cálculos de estructuras antes de construirlo, en lugar de ponerle camiones encima a ver si aguanta.
@codigo text
---- MODULE Contador ---- ## Especificación en TLA+.
VARIABLES x
Init == x = 0 ## Estado inicial.
Next == x < 3 /\ x' = x + 1 ## Transición: x' es el valor siguiente.
TypeOK == x \in 0..3 ## Invariante que el verificador comprueba en todos los estados.
====
@guiado
Endurece el análisis estático de un proyecto tuyo.
- Activa strict en tsconfig y corrige los errores que aparezcan.
- Activa las reglas recomendadas de ESLint con tipos y sube a cero advertencias.
- Añade CodeQL a tu repositorio de GitHub con la plantilla oficial.
- Escribe una lista de comprobación de revisión de código de diez puntos.
@solo
Haz la revisión de un pull request de un proyecto de código abierto usando tu lista y compara tus comentarios con los de los mantenedores.
@proyecto
Especifica en TLA+ (o en un simulador propio que explore todos los estados) el algoritmo de reservas de asientos con dos usuarios simultáneos, y demuestra que nunca se vende el mismo asiento dos veces.
@errores
- Desactivar reglas del linter para que pase :: Corrige la causa o documenta la excepción.
- Revisiones de mil líneas :: Haz cambios pequeños; nadie revisa bien mil líneas.
- Creer que los métodos formales sustituyen a las pruebas :: Se complementan: el modelo puede no coincidir con el código.
@terminos
- linter :: analizador de estilo y errores :: Herramienta de análisis estático ligero.
- formal methods :: métodos formales :: Técnicas matemáticas para especificar y verificar.
- model checking :: verificación de modelos :: Explorar todos los estados de un sistema.
- independent verification and validation :: verificación y validación independientes :: Revisión por un equipo distinto.
@resumen
- Análisis estático en cada cambio y con cero advertencias.
- Los métodos formales demuestran propiedades en todos los casos.
- Revisión sistemática y verificación independiente en lo crítico.
@recursos
- Aprende TLA+ (en inglés) :: https://learntla.com/
- SPIN model checker :: https://spinroot.com/
- CodeQL :: https://codeql.github.com/
@quiz
? ¿Qué hace el análisis estático?
* Examina el código sin ejecutarlo
- Ejecuta el código en producción
- Mide la velocidad
~ Detecta errores antes de ejecutar.
? ¿Qué hace un verificador de modelos?
* Explora todos los estados posibles buscando violaciones
- Prueba algunos ejemplos aleatorios
- Formatea el código
~ Exhaustivo dentro del modelo.
? ¿Qué es la verificación independiente?
* Revisión y pruebas hechas por un equipo distinto del que construyó
- Probar en otro ordenador
- Que el autor se revise a sí mismo
~ Evita los mismos puntos ciegos.

@examen
? ¿Qué diferencia verificación de validación?
* Verificar es cumplir la especificación; validar, resolver la necesidad real
- Son sinónimos
- Validar es solo para interfaces
~ Construir bien frente a construir lo correcto.
? ¿Qué norma exige MC/DC en el software aeronáutico más crítico?
* DO-178C
- ISO 9001
- HTTP/2
~ Nivel A de DO-178C.
? ¿Qué hace una herramienta de pruebas basadas en propiedades al encontrar un fallo?
* Lo reduce al contraejemplo mínimo
- Lo ignora
- Reinicia el programa
~ Facilita entender el error.
? ¿Qué lenguaje de especificación usa Amazon para diseñar protocolos distribuidos?
* TLA+
- HTML
- YAML
~ Encontró errores que las pruebas no vieron.
? Según Dijkstra, ¿qué pueden mostrar las pruebas?
* La presencia de errores, no su ausencia
- Que no hay errores
- La velocidad del programa
~ Por eso se combinan con análisis y demostraciones.

=== fiabilidad-en-produccion
# SRE, SLO y observabilidad | 50 | sre-presupuesto-de-errores,sre-percentil-99,sre-vigilante-de-latidos
@objetivos
- Definir SLI, SLO y presupuestos de errores
- Instrumentar con registros, métricas y trazas
- Diseñar alertas que avisen de lo que importa
@explica
La **ingeniería de fiabilidad de sitios** (SRE), creada en Google, trata la operación como un problema de ingeniería de software.

- Un **SLI** (indicador) mide algo que importa al usuario: porcentaje de peticiones correctas, latencia del percentil 99.
- Un **SLO** (objetivo) fija la meta: «el 99,9 % de las peticiones correctas en 30 días».
- El **presupuesto de errores** es lo que queda: con 99,9 %, puedes fallar el 0,1 % (unos 43 minutos al mes). Si se agota, se frenan las novedades y se trabaja en fiabilidad. Así se equilibran velocidad y estabilidad con datos, no con opiniones.

Ningún sistema es 100 % fiable, y perseguirlo paraliza el desarrollo.

La **observabilidad** es poder responder preguntas nuevas sobre el sistema sin desplegar código nuevo. Tres señales:

- **Registros** (*logs*) estructurados en JSON, con un identificador de petición.
- **Métricas**: series numéricas (peticiones por segundo, errores, latencia). Mide **percentiles**, no medias: la media esconde a los usuarios que esperan 5 segundos.
- **Trazas**: el recorrido de una petición por todos los servicios. **OpenTelemetry** es el estándar abierto.

Las **alertas** deben avisar de **síntomas** que sufre el usuario (el SLO está en peligro), no de causas sueltas (una CPU al 80 %). Cada alerta debe requerir una acción; las demás generan ruido y fatiga.

Los sistemas detectan componentes caídos con **latidos** (*heartbeats*): si una parte deja de enviar su señal periódica, se la da por caída. Las naves espaciales llevan un **perro guardián** (*watchdog*) de hardware que reinicia el ordenador si el software deja de dar señales.
@sirve
Para saber en todo momento si tu sistema funciona para los usuarios y para encontrar la causa de un problema en minutos.
@porque
No puedes mejorar lo que no mides. Sin observabilidad, cada incidente es adivinar a ciegas mientras los usuarios esperan.
@como
Para calcular percentiles sobre millones de peticiones, las herramientas de métricas agrupan las latencias en cubos de un histograma y estiman el percentil a partir de ellos, sin guardar cada valor.
@diario
El panel de un coche: no te muestra cada pieza del motor, sino lo que importa (velocidad, combustible, temperatura) y un testigo que se enciende cuando hay que actuar.
@codigo js
app.use((req, res, next) => {
  const inicio = performance.now(), id = crypto.randomUUID(); ## Identificador para rastrear la petición.
  res.on("finish", () => {
    console.log(JSON.stringify({ ## Registro estructurado: se puede buscar y agregar.
      id, metodo: req.method, ruta: req.route?.path, estado: res.statusCode,
      ms: Math.round(performance.now() - inicio), ## Alimenta la métrica de latencia.
    }));
  });
  next();
});
@guiado
Define la fiabilidad de una API tuya.
- Elige dos SLI: porcentaje de respuestas sin error 5xx y latencia p95.
- Fija un SLO para cada uno y calcula el presupuesto de errores mensual.
- Añade registros estructurados con identificador de petición.
- Escribe una alerta que avise solo cuando el SLO esté en peligro.
@solo
Calcula cuántos minutos de caída al mes permiten los SLO de 99 %, 99,9 % y 99,99 %.
@proyecto
Instrumenta un proyecto con OpenTelemetry (trazas y métricas), visualízalo en Grafana o en un servicio gratuito, define dos SLO con su panel y simula un incidente para comprobar que la alerta funciona.
@errores
- Medir la media de latencia :: Usa percentiles p95 y p99.
- Alertar por cada causa posible :: Alerta por síntomas que afectan al usuario.
- Registros en texto libre :: Usa registros estructurados con campos fijos.
@terminos
- site reliability engineering :: ingeniería de fiabilidad :: Operar sistemas con prácticas de ingeniería.
- service level objective :: objetivo de nivel de servicio :: Meta de fiabilidad medible.
- error budget :: presupuesto de errores :: Fallo permitido por el SLO.
- observability :: observabilidad :: Capacidad de entender el sistema desde fuera.
- watchdog :: perro guardián :: Mecanismo que reinicia un sistema que deja de responder.
@resumen
- SLI mide, SLO fija la meta, el presupuesto equilibra velocidad y estabilidad.
- Registros, métricas y trazas; percentiles, no medias.
- Alertas por síntomas, latidos para detectar caídas.
@recursos
- Libro de SRE de Google (en inglés, gratis) :: https://sre.google/books/
- OpenTelemetry :: https://opentelemetry.io/es/
@quiz
? ¿Qué es un presupuesto de errores?
* El fallo permitido según el SLO
- El dinero para arreglar errores
- El número de pruebas que pueden fallar
~ Con 99,9 % se permite el 0,1 %.
? ¿Por qué medir percentiles y no la media?
* Porque la media esconde las peores experiencias
- Porque es más fácil
- Porque la media no se puede calcular
~ El p99 muestra la cola lenta.
? ¿De qué deben avisar las alertas?
* De síntomas que afectan al usuario
- De cada métrica que sube
- De todos los registros de error
~ Cada alerta debe requerir una acción.

# Tolerancia a fallos, incidentes y postmortems | 55 | sre-cortacircuitos
@objetivos
- Aplicar tiempos límite, reintentos, cortacircuitos y degradación elegante
- Gestionar un incidente con roles claros
- Escribir postmortems sin culpables
@explica
En un sistema distribuido **algo siempre está fallando**. La tolerancia a fallos lo asume:

- **Tiempos límite** en toda llamada externa: esperar para siempre es la forma más común de propagar una caída.
- **Reintentos** con espera exponencial y jitter, solo en operaciones idempotentes.
- **Cortacircuitos** (*circuit breaker*): tras varios fallos seguidos deja de llamar al servicio caído durante un tiempo y responde al instante con un error o un valor alternativo; después prueba de nuevo con cautela.
- **Mamparos** (*bulkheads*): recursos separados por función, para que un fallo no hunda todo el barco.
- **Degradación elegante**: si falla la recomendación personalizada, muestra los productos más vendidos; la página sigue funcionando.

Un **incidente** se gestiona con roles: un **coordinador** que decide, quien **investiga**, y quien **comunica** a usuarios y empresa. Primero se **mitiga** (revertir el despliegue, desviar tráfico) y después se busca la causa.

El **postmortem sin culpables** documenta qué pasó, el impacto, la línea de tiempo, las causas y las acciones para que no se repita. Pregunta qué permitió el error, no quién lo cometió: las personas cometen errores; los sistemas deben hacerlos difíciles e inofensivos. Ejemplo célebre: en 1997 la sonda **Mars Pathfinder** se reiniciaba sola por una **inversión de prioridades**. Los ingenieros lo reprodujeron en tierra y activaron a distancia la **herencia de prioridades** con un parche enviado a Marte.

La **ingeniería del caos** provoca fallos a propósito en entornos controlados (apagar un servidor, añadir latencia) para comprobar que la tolerancia funciona antes de necesitarla.
@sirve
Para que una avería parcial no se convierta en una caída total y para que cada incidente deje el sistema más fuerte.
@porque
Las grandes caídas casi nunca tienen una sola causa: son fallos pequeños encadenados. Cortar la cadena en varios puntos es lo que da fiabilidad.
@como
Un cortacircuitos es una máquina de tres estados: cerrado (todo pasa), abierto (nada pasa, falla rápido) y semiabierto (pasa una prueba; si va bien se cierra, si falla se vuelve a abrir).
@diario
Los fusibles de casa: si un aparato hace cortocircuito, salta su fusible y el resto de la casa sigue con luz.
@codigo js
async function conLimite(promesa, ms) { ## Tiempo límite para cualquier llamada.
  let t; const limite = new Promise((_, no) => { t = setTimeout(() => no(new Error("Tiempo agotado")), ms); });
  try { return await Promise.race([promesa, limite]); } finally { clearTimeout(t); }
}
async function recomendaciones(usuario) {
  try { return await conLimite(servicioRecomendaciones(usuario), 300); }
  catch { return MAS_VENDIDOS; } ## Degradación elegante: la página sigue funcionando.
}
@guiado
Endurece una integración externa de un proyecto tuyo.
- Añade un tiempo límite a cada llamada a otro servicio.
- Añade reintentos con espera exponencial solo donde la operación sea idempotente.
- Define una respuesta alternativa para cuando el servicio no responda.
- Simula la caída del servicio y comprueba que tu aplicación sigue respondiendo.
@solo
Lee un postmortem público de una gran empresa tecnológica y resume la cadena de fallos, el impacto y las acciones correctivas.
@proyecto
Haz un ejercicio de caos sobre tu proyecto desplegado: apaga la base de datos de réplica, añade latencia a una dependencia y llena el disco de registros; documenta cada experimento y escribe el postmortem del peor resultado.
@errores
- Llamadas externas sin tiempo límite :: Pon siempre un máximo de espera.
- Reintentar en bucle contra un servicio caído :: Usa un cortacircuitos.
- Buscar culpables tras un incidente :: Busca las condiciones que permitieron el error y corrígelas.
@terminos
- timeout :: tiempo límite :: Máximo de espera de una operación.
- circuit breaker :: cortacircuitos :: Deja de llamar a un servicio que falla.
- graceful degradation :: degradación elegante :: Seguir funcionando con menos prestaciones.
- postmortem :: análisis posterior :: Documento de aprendizaje tras un incidente.
- chaos engineering :: ingeniería del caos :: Provocar fallos controlados para probar la resiliencia.
@resumen
- Tiempos límite, reintentos, cortacircuitos, mamparos y degradación elegante.
- En un incidente: roles claros, primero mitigar.
- Postmortems sin culpables y caos controlado para aprender antes del desastre.
@recursos
- Postmortems sin culpables (libro de SRE de Google, en inglés) :: https://sre.google/sre-book/postmortem-culture/
- Qué pasó en Mars Pathfinder (en inglés) :: https://www.cs.cornell.edu/courses/cs614/1999sp/papers/pathfinder.html
- Principios de la ingeniería del caos :: https://principlesofchaos.org/
@quiz
? ¿Qué hace un cortacircuitos abierto?
* Rechaza al instante las llamadas sin contactar con el servicio caído
- Llama más veces
- Reinicia el servidor
~ Falla rápido para no arrastrar al resto.
? ¿Qué se hace primero en un incidente?
* Mitigar el impacto
- Buscar al culpable
- Escribir el postmortem
~ Primero que los usuarios dejen de sufrir.
? ¿Qué busca un postmortem sin culpables?
* Las condiciones del sistema que permitieron el error
- La persona responsable
- Una excusa
~ Las personas fallan; los sistemas deben tolerarlo.

@examen
? ¿Qué es un SLO?
* Un objetivo medible de fiabilidad
- Un tipo de servidor
- Un lenguaje de consultas
~ Por ejemplo, 99,9 % de peticiones correctas.
? ¿Cuáles son las tres señales de la observabilidad?
* Registros, métricas y trazas
- CPU, memoria y disco
- Usuarios, ventas y visitas
~ Juntas permiten entender el sistema.
? ¿Qué es la degradación elegante?
* Seguir funcionando con menos prestaciones cuando algo falla
- Apagar el sistema de forma ordenada
- Mostrar una página de error bonita
~ El usuario puede seguir trabajando.
? ¿Qué problema tuvo la sonda Mars Pathfinder en 1997?
* Una inversión de prioridades que provocaba reinicios
- Un error de unidades
- Un desbordamiento de entero
~ Se corrigió activando la herencia de prioridades.
? ¿Para qué sirve la ingeniería del caos?
* Para comprobar la tolerancia a fallos provocando fallos controlados
- Para desordenar el código
- Para probar la interfaz
~ Mejor descubrirlo antes del incidente real.
