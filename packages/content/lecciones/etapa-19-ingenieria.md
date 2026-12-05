=== requisitos-y-diseno
# Requisitos e historias de usuario | 45 | requisitos-historia-de-usuario,requisitos-priorizar-con-moscow,requisitos-criterios-de-aceptacion
@objetivos
- Distinguir requisitos funcionales y no funcionales
- Escribir historias de usuario con criterios de aceptación verificables
- Priorizar el alcance de forma explícita
@explica
La mayoría de los proyectos que fracasan no lo hacen por el código: lo hacen porque se construyó **lo que no hacía falta**. La **ingeniería de requisitos** consiste en descubrir, escribir y acordar qué debe hacer el sistema.

- **Requisitos funcionales**: lo que el sistema hace («el estudiante puede descargar su certificado»).
- **Requisitos no funcionales** o atributos de calidad: cómo lo hace («la página carga en menos de 2 segundos», «cumple WCAG AA», «disponible el 99,9 % del tiempo»). Son los que más condicionan la arquitectura.

Una **historia de usuario** describe una necesidad desde quien la tiene: «**Como** estudiante, **quiero** guardar mi progreso **para** continuar otro día». Una buena historia cumple **INVEST**: independiente, negociable, valiosa, estimable, pequeña y comprobable.

Los **criterios de aceptación** dicen cuándo está terminada, en formato **Dado / Cuando / Entonces** (Gherkin): «Dado un estudiante con dos lecciones completadas, cuando vuelve a entrar, entonces ve la tercera lección como siguiente paso». Bien escritos se convierten directamente en pruebas automáticas.

Para priorizar, **MoSCoW** clasifica en *Must* (imprescindible), *Should* (importante), *Could* (deseable) y *Won't* (no esta vez). Decir qué queda fuera es tan importante como decir qué entra.
@sirve
Para construir lo correcto antes de construirlo bien, y para que equipo, cliente y usuarios compartan la misma idea de «terminado».
@porque
Corregir un requisito mal entendido cuesta poco en una conversación y muchísimo cuando ya está programado, probado y desplegado.
@como
Las técnicas para descubrir requisitos son entrevistas, observación del trabajo real, prototipos en papel y análisis de los datos existentes. Lo que la gente dice que necesita y lo que hace no siempre coincide: observa.
@diario
Encargar una tarta: «grande y de chocolate» no basta. ¿Para cuántas personas, para cuándo, hay alérgicos? Esas preguntas son ingeniería de requisitos.
@codigo text
Historia: Como estudiante, quiero ver mi racha de días seguidos para mantener la constancia. ## Quién, qué, para qué.
Prioridad: Should ## MoSCoW.
Escenario: racha que continúa
  Dado que estudié ayer ## Contexto.
  Cuando completo una lección hoy ## Acción.
  Entonces mi racha aumenta en 1 ## Resultado comprobable.
Requisito no funcional: la racha se calcula en la zona horaria del estudiante. ## Calidad y reglas.
@guiado
Escribe los requisitos de una funcionalidad de esta academia.
- Elige una mejora que te gustaría tener.
- Escríbela como historia de usuario.
- Redacta dos escenarios Dado/Cuando/Entonces, uno normal y otro con un caso límite.
- Añade un requisito no funcional y una prioridad MoSCoW.
@solo
Entrevista a una persona sobre una tarea que repite en su trabajo y escribe cinco historias de usuario a partir de lo que cuente.
@proyecto
Redacta el documento de requisitos de tu próximo proyecto: objetivos, usuarios, historias con criterios de aceptación, requisitos no funcionales y lo que queda fuera, y valídalo con alguien que lo usaría.
@errores
- Escribir soluciones en lugar de necesidades :: Describe el problema; la solución se decide después.
- Criterios vagos como «rápido» o «fácil» :: Usa números y condiciones comprobables.
- No decir qué queda fuera :: Lista los Won't explícitamente.
@terminos
- functional requirement :: requisito funcional :: Lo que el sistema debe hacer.
- non-functional requirement :: requisito no funcional :: Cualidad que debe tener el sistema.
- user story :: historia de usuario :: Necesidad escrita desde quien la tiene.
- acceptance criteria :: criterios de aceptación :: Condiciones para dar algo por terminado.
@resumen
- Requisitos funcionales y atributos de calidad.
- Historias con quién, qué y para qué; criterios Dado/Cuando/Entonces.
- Prioriza y declara lo que no entra.
@recursos
- Historias de usuario (Atlassian) :: https://www.atlassian.com/es/agile/project-management/user-stories
- Gherkin :: https://cucumber.io/docs/gherkin/reference/
@quiz
? ¿Cuál es un requisito no funcional?
* La página carga en menos de 2 segundos
- El usuario puede cambiar su contraseña
- El administrador puede borrar cursos
~ Describe una cualidad, no una función.
? ¿Qué formato tienen los criterios de aceptación en Gherkin?
* Dado, Cuando, Entonces
- Si, Entonces, Sino
- Antes, Durante, Después
~ Contexto, acción y resultado.
? ¿Qué significa Won't en MoSCoW?
* Que no se hará en esta entrega
- Que es urgente
- Que ya está hecho
~ Declara lo que queda fuera.

# Modelado y decisiones de arquitectura | 50
@objetivos
- Modelar un dominio con entidades, relaciones y reglas
- Leer y dibujar diagramas UML y C4
- Registrar decisiones de arquitectura con ADR
@explica
Antes de programar un sistema mediano conviene **modelarlo**: qué entidades existen, cómo se relacionan y qué reglas cumplen. El **diseño guiado por el dominio** (DDD) propone hablar con los expertos y usar en el código exactamente sus palabras (el **lenguaje ubicuo**): si el negocio dice «matrícula», tu clase se llama `Matricula`, no `Registro`.

Diagramas útiles:

- **Diagrama de clases** (UML): entidades, atributos y relaciones con su cardinalidad (uno a muchos…).
- **Diagrama de secuencia** (UML): quién llama a quién y en qué orden en un caso concreto.
- **Diagrama de estados**: los estados de una entidad y qué los cambia (un pedido: pendiente, pagado, enviado, entregado, cancelado).
- **Modelo C4**: cuatro zooms de la arquitectura: **contexto** (el sistema y su entorno), **contenedores** (aplicaciones y bases de datos), **componentes** y **código**.

Las decisiones importantes se documentan en un **ADR** (*Architecture Decision Record*): un archivo breve con el **contexto**, la **decisión**, las **alternativas** consideradas y las **consecuencias**. Dentro de dos años, alguien (quizá tú) preguntará «¿por qué PostgreSQL y no MongoDB?» y la respuesta estará ahí.
@sirve
Para pensar el sistema antes de escribir miles de líneas y para que un equipo entienda el mismo diseño.
@porque
Un diagrama de diez minutos revela relaciones mal pensadas que costarían semanas de migraciones. Y un ADR evita repetir debates ya cerrados.
@como
Los diagramas se pueden escribir como texto con herramientas como Mermaid o PlantUML, que se guardan en el repositorio junto al código y se revisan en los pull requests.
@diario
Un arquitecto dibuja planos antes de que llegue la grúa; y la memoria del proyecto explica por qué la escalera va a la izquierda.
@codigo text
stateDiagram-v2 ## Diagrama de estados en Mermaid.
  [*] --> Pendiente
  Pendiente --> Pagado: pago confirmado ## Evento que cambia el estado.
  Pendiente --> Cancelado: caduca a las 24 h
  Pagado --> Enviado: sale del almacén
  Enviado --> Entregado
@guiado
Modela el dominio de esta academia.
- Lista las entidades: estudiante, etapa, módulo, lección, ejercicio, examen, certificado.
- Dibuja sus relaciones con cardinalidades.
- Dibuja el diagrama de estados de un ejercicio para un estudiante.
- Escribe un ADR sobre por qué los ejercicios se ejecutan en el servidor y no en el navegador.
@solo
Dibuja el diagrama C4 de contexto y de contenedores de un proyecto tuyo.
@proyecto
Crea una carpeta docs/ en tu proyecto principal con el modelo del dominio, diagramas Mermaid de C4 y tres ADR de decisiones reales.
@errores
- Diagramas que nadie actualiza :: Guárdalos como texto en el repositorio y revísalos con el código.
- Nombres técnicos donde el negocio usa otros :: Usa el lenguaje del dominio.
- Decidir sin escribir las alternativas :: Un ADR sin alternativas no explica nada.
@terminos
- domain model :: modelo del dominio :: Representación de los conceptos y reglas del negocio.
- ubiquitous language :: lenguaje ubicuo :: Vocabulario compartido por expertos y código.
- sequence diagram :: diagrama de secuencia :: Interacciones ordenadas en el tiempo.
- architecture decision record :: registro de decisión de arquitectura :: Documento breve que justifica una decisión.
@resumen
- Modela entidades, relaciones, estados y reglas.
- UML para clases, secuencias y estados; C4 para la arquitectura.
- Cada decisión importante, en un ADR.
@recursos
- Modelo C4 :: https://c4model.com/
- Mermaid :: https://mermaid.js.org/
- ADR en GitHub :: https://adr.github.io/
@quiz
? ¿Qué es el lenguaje ubicuo?
* Usar en el código las mismas palabras que el negocio
- Un lenguaje de programación nuevo
- Traducir todo al inglés
~ Es una idea central de DDD.
? ¿Qué muestra un diagrama de secuencia?
* Quién llama a quién y en qué orden
- La estructura de las tablas
- El diseño visual
~ Interacciones en el tiempo.
? ¿Qué contiene un ADR?
* Contexto, decisión, alternativas y consecuencias
- Solo el código final
- El presupuesto
~ Explica el porqué.

@examen
? ¿Qué describe un requisito funcional?
* Lo que el sistema debe hacer
- Lo rápido que debe ser
- El lenguaje de programación
~ Las funciones del sistema.
? ¿Qué hace comprobable a un criterio de aceptación?
* Que describe un resultado concreto que se puede verificar
- Que es largo
- Que lo escribe el programador
~ Debe poder probarse.
? ¿Qué propone el modelo C4?
* Cuatro niveles de zoom de la arquitectura
- Cuatro capas de red
- Cuatro tipos de pruebas
~ Contexto, contenedores, componentes y código.
? ¿Qué diagrama muestra los estados de un pedido?
* El diagrama de estados
- El diagrama de clases
- El modelo C4 de contexto
~ Estados y transiciones.
? ¿Por qué escribir ADR?
* Para que el porqué de las decisiones no se pierda
- Porque lo exige Git
- Para reemplazar las pruebas
~ Evita repetir debates.

=== patrones-de-diseno
# Código limpio y principios SOLID | 50 | patrones-patron-strategy,patrones-patron-factory
@objetivos
- Aplicar las prácticas de código limpio
- Entender los cinco principios SOLID con ejemplos
- Refactorizar sin cambiar el comportamiento
@explica
El código se lee muchas más veces de las que se escribe. **Código limpio** es el que otra persona entiende y cambia con seguridad:

- **Nombres** que revelan la intención: `diasDesdeUltimoAcceso`, no `d`.
- **Funciones pequeñas** que hacen una sola cosa y en un solo nivel de abstracción.
- **Sin duplicación** de conocimiento (DRY), pero sin abstraer antes de tiempo.
- **Comentarios** que explican el porqué, no el qué.

Los principios **SOLID** guían el diseño orientado a objetos (y casi cualquier diseño):

- **S**, responsabilidad única: un módulo tiene un solo motivo para cambiar.
- **O**, abierto/cerrado: se amplía añadiendo código, no modificando el que funciona.
- **L**, sustitución de Liskov: un subtipo debe poder usarse donde se espera su tipo base sin sorpresas.
- **I**, segregación de interfaces: mejor varias interfaces pequeñas que una enorme.
- **D**, inversión de dependencias: la lógica de negocio depende de abstracciones, no de detalles como la base de datos concreta.

**Refactorizar** es mejorar la estructura sin cambiar el comportamiento, en pasos pequeños y con las **pruebas en verde** en cada paso. Los «olores» que lo piden: funciones largas, muchos parámetros, cadenas de `if` por tipo, clases que lo saben todo.
@sirve
Para que el proyecto siga siendo fácil de cambiar después de un año y de diez personas.
@porque
El coste de un software está en su mantenimiento. Un código confuso hace que cada cambio sea lento y arriesgado.
@como
Los editores modernos refactorizan con seguridad: renombrar símbolo, extraer función, mover a otro archivo. Se apoyan en el árbol de sintaxis, no en buscar y reemplazar texto.
@diario
Una cocina ordenada: cada utensilio tiene su sitio y una sola función. Cocinar es igual de difícil, pero encontrar las cosas no.
@codigo js
// Antes: una función con un if por cada tipo (viola abierto/cerrado).
function precio(tipo, base) { if (tipo === "estudiante") return base * 0.5; if (tipo === "senior") return base * 0.7; return base; }
// Después: cada regla es un dato; añadir un tipo no toca la función.
const DESCUENTOS = { estudiante: 0.5, senior: 0.7 }; ## Tabla de estrategias.
const precioFinal = (tipo, base) => base * (DESCUENTOS[tipo] ?? 1); ## Una sola responsabilidad.
@guiado
Refactoriza una función larga de un proyecto tuyo.
- Asegúrate de que tiene pruebas o escríbelas antes.
- Renombra variables poco claras.
- Extrae dos funciones con nombres que expliquen qué hacen.
- Ejecuta las pruebas tras cada paso.
@solo
Busca en tu código una cadena de if o switch por tipo y sustitúyela por una tabla de estrategias.
@proyecto
Haz una revisión de código completa de un proyecto tuyo antiguo con una lista de olores, y refactoriza los tres peores con pruebas que demuestren que nada cambió.
@errores
- Refactorizar sin pruebas :: Escribe primero las pruebas que fijan el comportamiento.
- Mezclar refactorización y nuevas funciones en un mismo cambio :: Sepáralos en commits distintos.
- Abstraer tras ver un solo caso :: Espera a la tercera repetición.
@terminos
- clean code :: código limpio :: Código fácil de leer y cambiar.
- refactoring :: refactorización :: Mejorar la estructura sin cambiar el comportamiento.
- code smell :: mal olor :: Señal de un problema de diseño.
- dependency inversion :: inversión de dependencias :: Depender de abstracciones.
@resumen
- Nombres claros, funciones pequeñas, comentarios que explican el porqué.
- SOLID: responsabilidad única, abierto/cerrado, Liskov, interfaces pequeñas, abstracciones.
- Refactoriza en pasos pequeños con pruebas verdes.
@recursos
- Catálogo de refactorizaciones de Martin Fowler (en inglés) :: https://refactoring.com/catalog/
- Refactoring.Guru en español :: https://refactoring.guru/es
@quiz
? ¿Qué dice el principio de responsabilidad única?
* Un módulo debe tener un solo motivo para cambiar
- Una clase solo puede tener un método
- Solo una persona puede editar un archivo
~ Una responsabilidad, un motivo.
? ¿Qué se necesita antes de refactorizar?
* Pruebas que fijen el comportamiento
- Un diagrama UML
- Cambiar de lenguaje
~ Así sabes que nada cambió.
? ¿Qué deben explicar los comentarios?
* El porqué
- Qué hace cada línea
- Quién escribió el código
~ El qué ya lo dice el código.

# Patrones de diseño esenciales | 55 | patrones-patron-observer,patrones-patron-adapter,patrones-patron-decorator
@objetivos
- Reconocer los patrones creacionales, estructurales y de comportamiento
- Aplicar Factory, Strategy, Observer, Adapter y Decorator
- Saber cuándo un patrón sobra
@explica
Un **patrón de diseño** es una solución probada a un problema que se repite, con un nombre que permite hablar de ella. El libro *Design Patterns* (1994, «la banda de los cuatro») catalogó 23, en tres familias:

**Creacionales** (cómo se crean objetos):
- **Factory**: una función decide qué objeto crear según los datos.
- **Builder**: construye objetos complejos paso a paso.
- **Singleton**: una única instancia (úsalo poco: complica las pruebas).

**Estructurales** (cómo se combinan):
- **Adapter**: traduce una interfaz ajena a la que tu código espera.
- **Decorator**: envuelve un objeto o función para añadirle comportamiento (caché, registro, reintentos) sin modificarlo.
- **Facade**: una interfaz simple delante de un subsistema complejo.

**De comportamiento** (cómo se comunican):
- **Strategy**: algoritmos intercambiables detrás de la misma interfaz.
- **Observer**: un objeto avisa a sus suscriptores cuando cambia (eventos).
- **Command**: una acción convertida en objeto, para deshacer o encolar.

En JavaScript y Python muchos patrones son casi invisibles porque las funciones son valores: Strategy es un objeto de funciones y Decorator, una función que envuelve otra. **No fuerces patrones**: úsalos cuando el problema aparece.
@sirve
Para resolver problemas de diseño conocidos sin reinventarlos y para comunicarte con otros desarrolladores con un vocabulario común.
@porque
Decir «aquí va un adaptador» transmite en tres palabras una estructura completa. Los frameworks que usas están llenos de patrones: middleware de Express (cadena de responsabilidad), eventos del DOM (observer), hooks de React (strategy y composición).
@como
Casi todos los patrones aplican la misma idea: separar lo que cambia de lo que permanece, y depender de interfaces en lugar de implementaciones concretas.
@diario
Un adaptador de enchufe de viaje (Adapter), una funda que añade batería al teléfono sin abrirlo (Decorator) y un grupo de mensajería donde todos reciben el aviso (Observer).
@codigo js
const conRegistro = (fn) => (...args) => { ## Decorator: envuelve sin modificar.
  console.log("llamada", fn.name, args);
  return fn(...args);
};
const sumar = (a, b) => a + b;
const sumarConRegistro = conRegistro(sumar); ## Mismo comportamiento, más registro.
const temperaturaEnC = (proveedor) => ({ c: (proveedor.f - 32) * 5 / 9 }); ## Adapter: traduce el formato ajeno.
@guiado
Aplica patrones en el editor libre.
- Escribe un decorador conReintentos(fn, n) que repita la llamada si lanza un error.
- Crea un Emisor con on y emitir, y suscribe dos funciones a un evento.
- Escribe un adaptador para una API de clima que devuelve los campos con otros nombres.
- Identifica qué patrón usa el middleware de Express.
@solo
Busca tres patrones en el código de una librería que uses (React, Express, Prisma) y explica qué problema resuelve cada uno.
@proyecto
Construye un pequeño sistema de notificaciones con Observer para los eventos, Strategy para el canal (correo, SMS, push) y Decorator para añadir registro y reintentos.
@errores
- Aplicar patrones por si acaso :: Espera a que el problema exista.
- Usar Singleton para todo :: Pasa las dependencias como parámetros.
- Observadores que nunca se desuscriben :: Devuelve una función para cancelar la suscripción.
@terminos
- design pattern :: patrón de diseño :: Solución reutilizable a un problema recurrente.
- adapter :: adaptador :: Traduce una interfaz a otra.
- decorator :: decorador :: Añade comportamiento envolviendo.
- observer :: observador :: Suscriptores avisados de cambios.
@resumen
- Creacionales, estructurales y de comportamiento.
- Factory, Strategy, Observer, Adapter y Decorator cubren la mayoría de los casos.
- En lenguajes con funciones como valores, los patrones son más ligeros.
@recursos
- Patrones de diseño en Refactoring.Guru :: https://refactoring.guru/es/design-patterns
- Patrones en JavaScript (patterns.dev, en inglés) :: https://www.patterns.dev/
@quiz
? ¿Qué patrón traduce una interfaz ajena a la que tu código espera?
* Adapter
- Observer
- Factory
~ Como un adaptador de enchufe.
? ¿Qué patrón usan los eventos del DOM?
* Observer
- Singleton
- Builder
~ Los escuchadores se suscriben.
? ¿Cuándo conviene un patrón?
* Cuando aparece el problema que resuelve
- Siempre, por si acaso
- Nunca en JavaScript
~ Los patrones resuelven problemas concretos.

@examen
? ¿Qué principio SOLID pide ampliar sin modificar?
* Abierto/cerrado
- Responsabilidad única
- Sustitución de Liskov
~ Se añade código nuevo.
? ¿Qué es refactorizar?
* Mejorar la estructura sin cambiar el comportamiento
- Añadir funciones nuevas
- Reescribir en otro lenguaje
~ El comportamiento se mantiene.
? ¿A qué familia pertenece Factory?
* Creacionales
- Estructurales
- De comportamiento
~ Decide cómo se crean objetos.
? ¿Qué patrón añade caché a una función sin modificarla?
* Decorator
- Adapter
- Facade
~ Envuelve la función original.
? ¿Qué patrón representa algoritmos intercambiables?
* Strategy
- Observer
- Command
~ Misma interfaz, distinto algoritmo.

=== diseno-de-sistemas
# Escalabilidad, caché y balanceo | 55 | sistemas-limitador-de-peticiones,sistemas-cache-con-caducidad,sistemas-balanceador-de-carga
@objetivos
- Diferenciar escalado vertical y horizontal
- Diseñar con cachés, balanceadores, CDN y limitación de peticiones
- Estimar la capacidad de un sistema con cálculos rápidos
@explica
**Escalar** es atender más carga sin empeorar. Hay dos caminos:

- **Vertical**: una máquina más grande. Sencillo, pero tiene techo y un único punto de fallo.
- **Horizontal**: más máquinas iguales. Exige que los servidores sean **sin estado** (*stateless*): la sesión y los datos viven en una base de datos o caché compartida, no en la memoria de un servidor concreto.

Las piezas clásicas:

- **Balanceador de carga**: reparte peticiones entre servidores (por turnos, por menor carga) y deja de enviar a los que no responden a la **comprobación de salud**.
- **Caché**: guarda resultados caros cerca de quien los pide. En el navegador, en una **CDN** cerca del usuario, en memoria con **Redis**. Lo difícil es **invalidar**: decidir cuándo un dato guardado deja de valer (TTL, borrado al escribir).
- **Limitación de peticiones** (*rate limiting*): protege de abusos y picos, respondiendo 429.
- **Réplicas de lectura** de la base de datos para repartir consultas.

Antes de diseñar, **estima**: 1 millón de usuarios al día con 20 peticiones cada uno son 20 millones al día, unas 230 por segundo de media y quizá 1000 en el pico. Con esos números sabes si basta un servidor o hacen falta veinte.
@sirve
Para diseñar sistemas que aguanten el éxito y para superar entrevistas de diseño de sistemas, habituales en empresas grandes.
@porque
Un sistema que funciona con 100 usuarios puede caerse con 10 000. Los cuellos de botella aparecen siempre en el recurso compartido: la base de datos.
@como
Una caché funciona por localidad: una pequeña parte de los datos recibe la mayoría de las peticiones. Si el 90 % de las lecturas encuentra el dato en caché, la base de datos solo recibe el 10 %.
@diario
Un supermercado en hora punta abre más cajas (horizontal) y pone los productos más vendidos junto a la entrada (caché).
@codigo text
Usuarios ──▶ CDN (estáticos en caché, cerca del usuario) ## Primera capa.
        ──▶ Balanceador ──▶ API 1 | API 2 | API 3 (sin estado) ## Escalado horizontal.
                              │
                              ├──▶ Redis (caché y sesiones, TTL) ## Lecturas frecuentes.
                              └──▶ PostgreSQL principal ──▶ réplicas de lectura ## Escrituras y lecturas.
@guiado
Diseña en papel un acortador de URLs para 100 millones de enlaces.
- Estima peticiones por segundo de creación y de redirección.
- Calcula cuánto espacio ocupan 100 millones de enlaces.
- Decide qué guardarías en caché y con qué TTL.
- Dibuja el diagrama con balanceador, servidores, caché y base de datos.
@solo
Explica qué pasaría con las sesiones de usuario si añades un segundo servidor que las guarda en memoria, y cómo lo resolverías.
@proyecto
Añade a una API tuya una caché con Redis, limitación de peticiones y dos instancias detrás de un balanceador con Docker Compose, y mide la diferencia con una prueba de carga.
@errores
- Guardar estado en la memoria del servidor :: Muévelo a una base o caché compartida.
- Cachear sin plan de invalidación :: Define TTL o borra la entrada al escribir.
- Diseñar sin números :: Estima carga, datos y crecimiento primero.
@terminos
- horizontal scaling :: escalado horizontal :: Añadir más máquinas.
- load balancer :: balanceador de carga :: Reparte peticiones entre servidores.
- cache invalidation :: invalidación de caché :: Decidir cuándo un dato guardado deja de valer.
- rate limiting :: limitación de peticiones :: Restringir cuántas peticiones acepta un cliente.
- stateless :: sin estado :: Que no guarda datos de sesión en su memoria.
@resumen
- Horizontal exige servidores sin estado.
- Balanceador, CDN, caché, réplicas y límites.
- Estima antes de diseñar.
@recursos
- System Design Primer (en inglés) :: https://github.com/donnemartin/system-design-primer
- Caché en HTTP (MDN) :: https://developer.mozilla.org/es/docs/Web/HTTP/Caching
@quiz
? ¿Qué requisito tiene el escalado horizontal?
* Servidores sin estado
- Una máquina más grande
- Una sola base de datos en memoria
~ Cualquier servidor debe poder atender cualquier petición.
? ¿Qué es lo más difícil de una caché?
* Invalidar los datos cuando dejan de valer
- Guardar datos
- Leer datos
~ Datos viejos causan errores sutiles.
? ¿Qué código HTTP responde un limitador de peticiones?
* 429
- 404
- 500
~ Too Many Requests.

# Colas, particionado y sistemas distribuidos | 60 | sistemas-particion-por-clave
@objetivos
- Desacoplar con colas de mensajes y eventos
- Particionar y replicar datos
- Entender el teorema CAP y cuándo usar microservicios
@explica
Las **colas de mensajes** (RabbitMQ, SQS, Kafka) desacoplan quién produce trabajo de quién lo hace. Registrar un pedido responde al instante y deja en la cola «enviar correo», «generar factura» y «avisar al almacén». Si el servicio de correo cae, los mensajes esperan. Como un mensaje puede entregarse **más de una vez**, los consumidores deben ser **idempotentes**.

Cuando los datos no caben en una máquina se **particionan** (*sharding*): cada servidor guarda una parte según una clave (el usuario, la región). Elegir mal la clave crea **puntos calientes**. El **hashing consistente** minimiza los datos que se mueven al añadir servidores. Se **replican** para no perderlos y para leer más.

El **teorema CAP**: ante una **partición de red**, un sistema distribuido debe elegir entre **consistencia** (todos ven el último dato o reciben un error) y **disponibilidad** (todos reciben respuesta, quizá desactualizada). Un banco elige consistencia; una red social, disponibilidad con **consistencia eventual**.

Los **microservicios** dividen un sistema en servicios desplegables por separado, cada uno con sus datos. Permiten que muchos equipos trabajen en paralelo, pero añaden red, latencia, fallos parciales y complejidad de operación. Para la mayoría de los proyectos, un **monolito modular** bien organizado es la mejor opción inicial.
@sirve
Para sistemas que procesan millones de eventos, sobreviven a la caída de partes y crecen con la organización.
@porque
En un sistema distribuido, la red falla, los relojes no coinciden y los mensajes se duplican. Diseñar asumiéndolo es la diferencia entre un sistema robusto y uno frágil.
@como
Kafka guarda los mensajes en un registro ordenado y persistente por partición; cada consumidor recuerda hasta dónde leyó, así puede releer el historial o recuperarse tras un fallo.
@diario
Una cocina de restaurante con comandas: el camarero deja la comanda (cola) y sigue atendiendo; cada cocinero toma la siguiente cuando está libre.
@codigo js
const procesados = new Set(); ## Consumidor idempotente.
async function alRecibir(mensaje) {
  if (procesados.has(mensaje.id)) return; ## Repetido: no se procesa otra vez.
  await enviarCorreo(mensaje.datos);
  procesados.add(mensaje.id); ## En producción se guarda en la base de datos.
}
@guiado
Diseña el procesamiento de pedidos de una tienda.
- Lista lo que debe pasar al confirmar un pedido.
- Separa lo que el usuario necesita al instante de lo que puede ir a una cola.
- Explica qué ocurre si el servicio de facturas cae una hora.
- Decide qué clave usarías para particionar los pedidos y por qué.
@solo
Explica con un ejemplo real qué elegiría un sistema de reservas de vuelos ante una partición de red: consistencia o disponibilidad.
@proyecto
Añade a una API una cola de trabajos (por ejemplo, con BullMQ y Redis) para enviar correos en segundo plano, con reintentos, cola de mensajes fallidos y consumidores idempotentes.
@errores
- Suponer que cada mensaje llega una sola vez :: Diseña consumidores idempotentes.
- Empezar con microservicios :: Empieza con un monolito modular y separa cuando haya motivos.
- Particionar por una clave con valores muy desiguales :: Elige una clave que reparta la carga.
@terminos
- message queue :: cola de mensajes :: Almacén intermedio de trabajos pendientes.
- sharding :: particionado :: Repartir datos entre servidores.
- eventual consistency :: consistencia eventual :: Las réplicas coinciden con el tiempo.
- idempotent :: idempotente :: Que aplicarlo varias veces equivale a aplicarlo una.
- microservices :: microservicios :: Servicios pequeños desplegados por separado.
@resumen
- Las colas desacoplan y absorben picos; los consumidores deben ser idempotentes.
- Particionar para crecer, replicar para no perder.
- CAP: ante una partición, consistencia o disponibilidad.
@recursos
- Designing Data-Intensive Applications (libro, en inglés) :: https://dataintensive.net/
- Microservicios según Martin Fowler (en inglés) :: https://martinfowler.com/articles/microservices.html
@quiz
? ¿Por qué deben ser idempotentes los consumidores de una cola?
* Porque un mensaje puede entregarse más de una vez
- Para ser más rápidos
- Porque lo exige JavaScript
~ Las entregas duplicadas son normales.
? Según CAP, ¿qué se elige ante una partición de red?
* Entre consistencia y disponibilidad
- Entre velocidad y seguridad
- Entre SQL y NoSQL
~ No se pueden tener ambas durante la partición.
? ¿Cuál es una buena arquitectura inicial para la mayoría de proyectos?
* Un monolito modular
- Cien microservicios
- Un servidor por función
~ Se separa cuando hay motivos reales.

@examen
? ¿Qué hace un balanceador de carga?
* Reparte peticiones entre varios servidores
- Cifra la conexión
- Guarda la base de datos
~ Y retira los servidores que fallan.
? ¿Qué es el particionado?
* Repartir los datos entre varios servidores según una clave
- Hacer copias de seguridad
- Dividir el código en archivos
~ También se llama sharding.
? ¿Qué es la consistencia eventual?
* Que las réplicas acaban coincidiendo con el tiempo
- Que los datos nunca coinciden
- Que todo es inmediato
~ Durante un tiempo pueden diferir.
? ¿Dónde se guarda la sesión al escalar horizontalmente?
* En un almacén compartido como Redis o la base de datos
- En la memoria de cada servidor
- En el balanceador
~ Así cualquier servidor la encuentra.
? ¿Cuál es un coste de los microservicios?
* Más complejidad de red, despliegue y fallos parciales
- No se pueden probar
- Solo funcionan en Java
~ La distribución tiene precio.

=== proceso-y-equipo
# Agile, Scrum y Kanban | 45 | proceso-sprints-necesarios,proceso-estimacion-pert
@objetivos
- Entender los valores del desarrollo ágil
- Participar en los eventos de Scrum y en un tablero Kanban
- Estimar y planificar con datos
@explica
El **Manifiesto Ágil** (2001) propone entregar software funcionando a menudo, colaborar con el cliente y responder al cambio, en lugar de planificarlo todo al principio. No es ausencia de método: es planificar en ciclos cortos y aprender de cada entrega.

**Scrum** organiza el trabajo en **sprints** de 1 a 4 semanas:

- Roles: **Product Owner** (prioriza qué aporta más valor), **Scrum Master** (facilita y elimina bloqueos) y el **equipo de desarrollo**.
- Artefactos: **product backlog** (todo lo pendiente, priorizado) y **sprint backlog** (lo elegido para el sprint).
- Eventos: **planificación**, **reunión diaria** de 15 minutos (qué hice, qué haré, qué me bloquea), **revisión** (se enseña lo hecho) y **retrospectiva** (cómo mejorar la forma de trabajar).

**Kanban** visualiza el flujo en un tablero (por hacer, en curso, en revisión, hecho) y **limita el trabajo en curso**: terminar antes de empezar.

Para **estimar**, los equipos usan **puntos de historia** (complejidad relativa) y miden su **velocidad** real. También sirve la estimación de tres valores (PERT): optimista, probable y pesimista. Lo que cuenta no es acertar siempre, sino que el error sea pequeño y conocido.
@sirve
Para trabajar en cualquier equipo profesional de software: casi todos usan alguna variante de Scrum o Kanban.
@porque
Los requisitos cambian y nadie sabe todo al principio. Entregar cada pocas semanas permite corregir el rumbo antes de gastar meses en lo equivocado.
@como
La velocidad de un equipo es estable si el equipo y el tipo de trabajo lo son. Usar la media de los últimos sprints para planificar es más fiable que cualquier promesa.
@diario
Organizar una mudanza en fines de semana: cada fin de semana (sprint) eliges qué habitaciones empacar, al final revisas qué falló y ajustas el siguiente.
@codigo text
| Por hacer          | En curso (máx. 3)  | En revisión     | Hecho          | ## Tablero Kanban.
| Exportar a PDF (5) | Login con Google   | Filtro de fecha | Registro       | ## Puntos entre paréntesis.
| Modo oscuro (3)    | Paginación         |                 | Recuperar clave|
Velocidad de los últimos 3 sprints: 21, 18, 24 → media 21 puntos ## Planificación con datos.
@guiado
Organiza tu próximo proyecto como un equipo ágil.
- Escribe el product backlog con al menos diez historias.
- Estima cada historia en puntos (1, 2, 3, 5, 8).
- Planifica un sprint de una semana según tu disponibilidad.
- Al final, haz una retrospectiva: qué fue bien, qué no y qué cambiarás.
@solo
Lleva un tablero Kanban personal durante dos semanas con un límite de tres tareas en curso y anota qué cambió en tu forma de terminar cosas.
@proyecto
Desarrolla tu siguiente proyecto en tres sprints documentados: backlog, planificación, tablero, demo grabada al final de cada sprint y retrospectivas.
@errores
- Usar Scrum como un calendario de reuniones :: El objetivo es entregar y aprender, no reunirse.
- Empezar muchas tareas a la vez :: Limita el trabajo en curso.
- Comparar la velocidad de equipos distintos :: Los puntos son relativos a cada equipo.
@terminos
- sprint :: iteración :: Ciclo corto de trabajo con objetivo.
- backlog :: lista de pendientes :: Trabajo priorizado por hacer.
- daily stand-up :: reunión diaria :: Sincronización breve del equipo.
- velocity :: velocidad :: Puntos completados por sprint.
- work in progress :: trabajo en curso :: Tareas empezadas y no terminadas.
@resumen
- Ágil: entregas frecuentes y adaptación.
- Scrum: roles, sprints, backlog y cuatro eventos.
- Kanban: flujo visible y límite de trabajo en curso.
@recursos
- Manifiesto Ágil en español :: https://agilemanifesto.org/iso/es/manifesto.html
- Guía de Scrum en español :: https://scrumguides.org/
@quiz
? ¿Para qué sirve la retrospectiva?
* Para mejorar la forma de trabajar del equipo
- Para enseñar el producto al cliente
- Para estimar historias
~ Mira el proceso, no el producto.
? ¿Qué limita Kanban?
* El trabajo en curso
- El número de personas
- La duración de las reuniones
~ Terminar antes de empezar.
? ¿Qué mide la velocidad?
* Los puntos que el equipo completa por sprint
- Las líneas de código por día
- Las horas trabajadas
~ Sirve para planificar.

# Versionado, documentación y liderazgo técnico | 45 | proceso-versionado-semantico
@objetivos
- Publicar versiones con versionado semántico y changelog
- Escribir documentación útil para cada público
- Crecer de desarrollador a referente técnico
@explica
El **versionado semántico** (SemVer) numera las versiones como `MAYOR.MENOR.PARCHE`: el **parche** corrige errores sin cambiar la interfaz, la **menor** añade funciones compatibles y la **mayor** rompe la compatibilidad. Así quien usa tu librería sabe si puede actualizar sin miedo. Los **Conventional Commits** (`feat:`, `fix:`, `feat!:`) permiten generar la versión y el **changelog** automáticamente.

La documentación tiene varios públicos y formas (marco **Diátaxis**):

- **Tutoriales**: aprender haciendo, para quien empieza.
- **Guías prácticas**: cómo conseguir algo concreto.
- **Referencia**: la descripción exacta de cada función o ruta.
- **Explicaciones**: el porqué del diseño.

Un buen **README** responde en un minuto: qué es, cómo se instala, cómo se usa y cómo se contribuye.

Crecer profesionalmente no es solo escribir más código. Un **ingeniero sénior** multiplica al equipo: revisa con amabilidad y criterio, escribe documentos de diseño (**RFC**) antes de los cambios grandes, enseña, estima con honestidad, dice «no lo sé» y se hace responsable de lo que pasa en producción. La comunicación escrita clara es una de las habilidades técnicas más valiosas.
@sirve
Para que tu trabajo lo puedan usar, mantener y continuar otras personas, y para crecer hacia puestos de mayor responsabilidad.
@porque
El software dura años y pasa por muchas manos. Lo que no está documentado se pierde cuando alguien cambia de equipo.
@como
Las herramientas de publicación (semantic-release, changesets) leen los mensajes de commit desde la última versión, deciden el tipo de cambio, actualizan el número, escriben el changelog y publican el paquete.
@diario
Las instrucciones de un mueble: el tutorial es el montaje paso a paso, la referencia es la lista de piezas y la explicación es por qué ese tornillo va primero.
@codigo text
feat: exportar el certificado en PDF ## Función nueva → versión menor (1.4.0 → 1.5.0).
fix: corregir la fecha del certificado ## Corrección → parche (1.5.0 → 1.5.1).
feat!: cambiar el formato de la API de progreso ## Cambio incompatible → mayor (1.5.1 → 2.0.0).
@guiado
Pon orden en un repositorio tuyo.
- Reescribe el README con qué es, instalación, uso y contribución.
- Usa Conventional Commits en tus próximos cinco commits.
- Publica una etiqueta de versión v1.0.0 con su changelog.
- Escribe una página de explicación sobre una decisión de diseño.
@solo
Lee la documentación de una librería que uses y clasifica sus páginas según Diátaxis: ¿qué tipo falta?
@proyecto
Escribe un documento de diseño (RFC) para una funcionalidad grande de tu proyecto: problema, propuesta, alternativas, riesgos y plan de despliegue, y pide comentarios a otra persona antes de programar.
@errores
- Romper la API en una versión menor :: Los cambios incompatibles suben la versión mayor.
- Documentación que solo repite el código :: Explica el porqué y da ejemplos.
- Medir tu valor solo por el código que escribes :: Cuenta también lo que ayudas a otros a lograr.
@terminos
- semantic versioning :: versionado semántico :: Número de versión que comunica el tipo de cambio.
- changelog :: registro de cambios :: Lista de cambios por versión.
- request for comments :: solicitud de comentarios :: Documento de diseño que se discute antes de implementar.
- technical leadership :: liderazgo técnico :: Guiar decisiones técnicas y personas.
@resumen
- SemVer: mayor rompe, menor añade, parche corrige.
- Documenta para cada público: tutorial, guía, referencia y explicación.
- La seniority se mide por el impacto en el equipo.
@recursos
- Versionado semántico en español :: https://semver.org/lang/es/
- Conventional Commits en español :: https://www.conventionalcommits.org/es/v1.0.0/
- Diátaxis (en inglés) :: https://diataxis.fr/
@quiz
? ¿Qué número sube con un cambio incompatible?
* El mayor
- El menor
- El parche
~ Avisa de que puede romper.
? ¿Qué tipo de documentación describe con exactitud cada función?
* La referencia
- El tutorial
- La explicación
~ Es para consultar, no para aprender desde cero.
? ¿Qué es un RFC en un equipo?
* Un documento de diseño que se discute antes de implementar
- Un tipo de commit
- Una reunión diaria
~ Se pide opinión antes de construir.

@examen
? ¿Qué rol prioriza el backlog en Scrum?
* El Product Owner
- El Scrum Master
- El cliente final
~ Decide qué aporta más valor.
? ¿Qué versión sigue a 2.3.1 con una función nueva compatible?
* 2.4.0
- 3.0.0
- 2.3.2
~ Sube la menor y el parche vuelve a 0.
? ¿Qué limita un tablero Kanban?
* El trabajo en curso
- Las historias del backlog
- El tamaño del equipo
~ Para terminar antes de empezar.
? ¿Qué debe responder un buen README?
* Qué es, cómo se instala, cómo se usa y cómo contribuir
- Solo la licencia
- La historia del autor
~ En un minuto.
? ¿Qué indica el prefijo feat! en un commit?
* Un cambio incompatible
- Una corrección
- Un cambio de estilo
~ El signo de exclamación marca la ruptura.
