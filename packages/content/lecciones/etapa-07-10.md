=== componentes-y-estado
# React: componentes y estado | 45 | react-componente-como-funcion,react-estado-inmutable
@objetivos
- Crear componentes con props
- Actualizar estado
@explica
**React** construye interfaces con **componentes**: funciones que reciben **props** y devuelven **JSX**, una sintaxis parecida a HTML. Resuelve el problema de mantener la pantalla sincronizada con los datos.

El **estado** (`useState`) son datos que cambian; al cambiar, React vuelve a ejecutar el componente (**render**). Los **eventos** se pasan como `onClick`. Para condiciones usa `&&` o ternario; para **listas**, `map` con `key` estable.

**Vite** crea y sirve el proyecto: `npm create vite@latest`.
@sirve
Para interfaces grandes hechas de piezas pequeñas.
@porque
Modificar el DOM a mano se vuelve inmanejable.
@como
React compara la descripción nueva con la anterior y cambia solo lo distinto en el DOM.
@diario
Piezas de construcción: cada una recibe forma y color.
@codigo jsx
function Contador({ inicial }) { ## Componente con una prop.
  const [n, setN] = useState(inicial); ## Estado y su actualizador.
  return <button onClick={() => setN((v) => v + 1)}>Van {n}</button>; ## Al pulsar pide otro render.
}
@guiado
Crea tu primer proyecto.
- npm create vite@latest mi-app -- --template react-ts
- cd mi-app, npm install, npm run dev
- Crea Contador.
- Úsalo dos veces: cada uno con su estado.
@solo
Lista de tareas con agregar y marcar.
@proyecto
Panel con tarjetas reutilizables y filtros.
@errores
- Mutar el estado :: Crea otro objeto o arreglo.
- key con el índice en listas que cambian :: Usa un id.
@terminos
- component :: componente :: Pieza de interfaz.
- props :: propiedades :: Datos recibidos.
- state :: estado :: Datos que cambian.
@resumen
- La interfaz es función del estado.
- El estado no se muta.
@recursos
- React: Aprende :: https://es.react.dev/learn
@quiz
? ¿Qué provoca un nuevo render?
* Cambiar el estado
- Declarar const
- Un comentario
~ setState lo pide.
? ¿Para qué sirve key?
* Identificar elementos de una lista
- Dar estilo
- Cifrar
~ Entre renders.
@examen
? ¿Un componente puede modificar sus props?
* No
- Sí
- Solo con useEffect
~ Son de solo lectura.
? lista.push(x); setLista(lista) falla porque…
* Es la misma referencia
- push no existe
- Falta key
~ React no ve cambio.
? ¿Qué es JSX?
* Sintaxis que describe interfaz
- Una base de datos
- Un servidor
~ Se transforma en llamadas JS.
? setN(v => v+1) conviene porque…
* Usa el último valor
- Es más corto
- Evita renders
~ Forma funcional.

=== hooks-y-formularios
# Hooks y formularios | 50 | react-dependencias-cambiadas,react-reducer-de-formulario
@objetivos
- Usar los hooks principales
- Validar formularios
@explica
Los **hooks** son funciones `use…` que se llaman siempre en el mismo orden, en el nivel superior.

`useEffect` sincroniza con algo externo y puede limpiar. `useRef` guarda un valor sin renderizar o accede al DOM. `useMemo` y `useCallback` evitan recalcular. `useContext` lee datos compartidos. Un **custom hook** agrupa lógica.

**React Hook Form** gestiona campos y **Zod** valida con un esquema.
@sirve
Para reutilizar lógica con estado.
@porque
Antes esa lógica quedaba repartida en clases.
@como
React guarda los hooks de cada componente en una lista por orden de llamada; por eso no van dentro de if.
@diario
Enchufes: conectas capacidades a un componente.
@codigo jsx
function useAncho() { ## Custom hook.
  const [w, setW] = useState(window.innerWidth); ## Estado inicial.
  useEffect(() => { ## Se conecta con el navegador.
    const f = () => setW(window.innerWidth); ## Lee el ancho.
    window.addEventListener("resize", f); ## Escucha.
    return () => window.removeEventListener("resize", f); ## Limpia.
  }, []); ## Solo al montar.
  return w; ## Comparte el valor.
}
@guiado
Construye un formulario.
- Campo controlado con value y onChange.
- Valida al enviar.
- Muestra el error junto al campo.
- Deshabilita mientras envía.
@solo
Escribe useLocalStorage.
@proyecto
Registro con React Hook Form y Zod.
@errores
- Efecto para calcular datos derivados :: Calcula en el render.
- Omitir dependencias :: Usarás valores viejos.
@terminos
- hook :: gancho :: Función use….
- side effect :: efecto :: Sincronizar con lo externo.
- controlled input :: campo controlado :: Valor en el estado.
@resumen
- Hooks arriba y en orden.
- Todo efecto que se conecta, se limpia.
@recursos
- React: Referencia de hooks :: https://es.react.dev/reference/react/hooks
@quiz
? ¿Dónde se llaman los hooks?
* En el nivel superior del componente
- Dentro de if
- En un ciclo
~ El orden debe ser estable.
? useRef al cambiar…
* No provoca render
- Provoca render
- Borra el estado
~ Es un valor persistente.
@examen
? ¿Cuándo se ejecuta la limpieza de un efecto?
* Antes del siguiente efecto y al desmontar
- Nunca
- Antes del primer render
~ Evita fugas.
? ¿Qué memoriza useMemo?
* Un resultado
- Un componente
- El DOM
~ useCallback memoriza funciones.
? ¿Para qué sirve Zod?
* Validar datos con un esquema
- Animar
- Enrutar
~ También infiere tipos.
? Un dato derivado del estado debe…
* Calcularse en el render
- Guardarse en otro estado
- Ir en un efecto
~ Evita desincronización.

=== aplicaciones-react
# Aplicaciones React reales | 50 | react-emparejar-ruta,react-estado-de-una-peticion
@objetivos
- Enrutar y consumir APIs
- Elegir gestión de estado y herramientas
@explica
**React Router** muestra pantallas según la URL. Al consumir APIs considera cuatro estados: cargando, error, vacío y datos.

**Estado global**: Context para pocos datos que cambian poco; **Zustand** sencillo; **Redux Toolkit** con reglas estrictas para equipos grandes.

Estilos: **Tailwind CSS** (clases utilitarias), **shadcn/ui** (componentes que copias a tu proyecto), **Material UI** (biblioteca completa), **Framer Motion** (animación). **Error boundaries** aíslan fallos. **Testing**: React Testing Library prueba lo que ve la persona.
@sirve
Para productos con muchas pantallas.
@porque
Sin estructura, cada pantalla reinventa todo.
@como
El enrutador escucha la URL y elige componentes; carga diferida divide el código.
@diario
Un centro comercial: directorio (rutas), tiendas (páginas), administración (estado global).
@codigo jsx
const useCarrito = create((set) => ({ ## Store de Zustand.
  items: [], ## Estado inicial.
  agregar: (x) => set((s) => ({ items: [...s.items, x] })), ## Acción inmutable.
}));
function Boton({ p }) { ## Componente consumidor.
  const agregar = useCarrito((s) => s.agregar); ## Selecciona solo lo que usa.
  return <button onClick={() => agregar(p)}>Agregar</button>; ## Ejecuta la acción.
}
@guiado
Organiza por funcionalidad.
- features/productos con vista, api y tipos.
- Ruta /productos/:id.
- Estados de carga y error.
- Prueba del botón.
@solo
Dibuja qué estado es local, global o del servidor en una tienda.
@proyecto
Sistema de ventas con rutas, carrito y pruebas.
@errores
- Todo en estado global :: Empieza local.
- Optimizar sin medir :: Usa React DevTools Profiler.
@terminos
- router :: enrutador :: URL a pantalla.
- store :: almacén :: Estado global.
- lazy loading :: carga diferida :: Cargar al necesitar.
@resumen
- Cuatro estados por petición.
- Mide antes de optimizar.
@recursos
- React Router :: https://reactrouter.com/
- Testing Library :: https://testing-library.com/docs/react-testing-library/intro/
@quiz
? ¿Dónde empieza el estado?
* Local, donde se usa
- Siempre global
- En la URL siempre
~ Se eleva si hace falta.
? ¿Qué prueba React Testing Library?
* Lo que percibe la persona
- Detalles internos
- El CSS
~ Busca por rol y texto.
@examen
? ¿Qué estados tiene una petición?
* Cargando, error, vacío y datos
- Solo datos
- Dos colores
~ Hay que diseñar todos.
? ¿Qué es shadcn/ui?
* Componentes que copias a tu código
- Un servidor
- Un ORM
~ Los controlas tú.
? ¿Qué aísla fallos de render?
* Error boundary
- useRef
- key
~ Muestra una alternativa.
? Los filtros compartibles conviene guardarlos en…
* La URL
- useRef
- localStorage
~ Se pueden enlazar.

=== servidores-con-node-js
# HTTP, Node.js y Express | 45 | back-codigo-de-estado,back-enrutador
@objetivos
- Crear un servidor con rutas
- Usar métodos, códigos y middleware
@explica
Un **servidor** espera solicitudes y responde. **Métodos**: GET lee, POST crea, PUT reemplaza, PATCH modifica, DELETE borra. **Códigos**: 2xx bien, 3xx redirección, 4xx error del cliente, 5xx error del servidor.

**Express** organiza **rutas**. Cada manejador recibe `req` y `res`. Un **middleware** se ejecuta en cadena: registra, autentica, valida.
@sirve
Para que el frontend tenga con quién hablar.
@porque
Las reglas y datos no pueden depender del navegador.
@como
Node usa un event loop: atiende muchas conexiones sin bloquear mientras espera a la base de datos.
@diario
Recepción: recibe, revisa identificación (middleware) y dirige a la oficina (ruta).
@codigo js
import express from "express"; ## Importa Express.
const app = express(); ## Crea la aplicación.
app.use(express.json()); ## Middleware: lee JSON.
app.get("/salud", (req, res) => res.json({ ok: true })); ## Ruta GET.
app.use((err, req, res, next) => res.status(500).json({ error: "Error interno" })); ## Manejo central de errores.
app.listen(3000); ## Escucha en el puerto 3000.
@guiado
Levanta tu servidor.
- npm init -y y npm i express.
- Crea server.js con type module.
- node server.js
- Abre /salud y mira Network.
@solo
Agrega GET y POST /tareas en memoria.
@proyecto
CRUD completo de productos con validación.
@errores
- Responder dos veces :: Usa return tras res.json.
- Mostrar el error interno :: Regístralo y responde un mensaje genérico.
@terminos
- endpoint :: punto de acceso :: Método y ruta.
- middleware :: intermediario :: Paso en la cadena.
- status code :: código de estado :: Resultado numérico.
@resumen
- Método + ruta + código.
- Valida todo lo que entra.
@recursos
- Express: Guía :: https://expressjs.com/es/guide/routing.html
@quiz
? ¿Código al crear un recurso?
* 201
- 404
- 301
~ Created.
? ¿Qué método lee?
* GET
- POST
- DELETE
~ No debe modificar.
@examen
? 401 significa…
* No autenticado
- Sin permiso
- Creado
~ 403 es sin permiso.
? Si un middleware no llama a next…
* La cadena se detiene
- Continúa igual
- Se reinicia
~ Debe responder él.
? 5xx indica…
* Error del servidor
- Error del cliente
- Éxito
~ La culpa es del servidor.
? ¿Quién debe validar los datos?
* El servidor siempre
- Solo el navegador
- Nadie
~ El cliente no es de confianza.

=== autenticacion
# Sesiones, JWT y permisos | 50 | back-permisos-por-rol,back-sesion-vigente
@objetivos
- Distinguir autenticación y autorización
- Proteger rutas
@explica
**Autenticación**: quién eres. **Autorización**: qué puedes hacer.

**Sesión**: el servidor guarda el estado y el navegador una **cookie** `HttpOnly`, `Secure` y `SameSite`. **JWT**: token firmado con los datos; se verifica sin consultar, pero revocarlo antes de que caduque requiere más trabajo.

Contraseñas: hash lento con sal (argon2id, scrypt). **Roles** agrupan permisos. **Validación** con esquemas.
@sirve
Para proteger cuentas y datos.
@porque
HTTP no recuerda quién eres entre solicitudes.
@como
Al acceder se crea un identificador aleatorio; cada solicitud lo envía y el servidor lo comprueba.
@diario
Pulsera de un hotel: identifica; según su color, entras a unas zonas.
@codigo js
function requiereRol(rol) { ## Crea un middleware.
  return (req, res, next) => { ## Recibe la cadena.
    if (!req.user) return res.status(401).json({ error: "Inicia sesión" }); ## No autenticado.
    if (req.user.rol !== rol) return res.status(403).json({ error: "Sin permiso" }); ## No autorizado.
    next(); ## Continúa.
  };
}
@guiado
Analiza un inicio de sesión propio.
- Mira Set-Cookie en Network.
- Comprueba HttpOnly.
- Cierra sesión y repite la solicitud.
@solo
Escribe la matriz de permisos de un blog.
@proyecto
Sistema de usuarios con registro, acceso, roles y cambio de contraseña.
@errores
- Guardar contraseñas cifradas o en texto :: Usa hash con sal.
- Ocultar el botón como única protección :: Comprueba en el servidor.
@terminos
- authentication :: autenticación :: Quién eres.
- authorization :: autorización :: Qué puedes.
- hash :: resumen :: Transformación sin vuelta.
@resumen
- 401 identidad, 403 permiso.
- Cookies HttpOnly para sesiones.
@recursos
- OWASP: Autenticación :: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
@quiz
? ¿Qué impide HttpOnly?
* Que JavaScript lea la cookie
- Que se envíe
- Que caduque
~ Reduce el daño de un XSS.
? Autorización responde…
* Qué puedes hacer
- Quién eres
- Dónde estás
~ Identidad es autenticación.
@examen
? ¿Por qué una sal?
* Para que contraseñas iguales den hash distinto
- Para cifrar
- Para acortar
~ Frena tablas precalculadas.
? ¿Ventaja de sesiones en servidor?
* Se revocan al instante
- No usan memoria
- No necesitan cookie
~ Basta borrarlas.
? ¿El contenido de un JWT es secreto?
* No, solo está firmado
- Sí
- Solo con HTTPS
~ Cualquiera puede decodificarlo.
? Mensaje correcto ante acceso fallido:
* Correo o contraseña no coinciden
- Ese correo no existe
- Contraseña corta
~ No revela cuentas.

=== arquitectura
# Capas, SOLID y NestJS | 45 | back-inyeccion-de-dependencias,back-estrategia-de-descuento
@objetivos
- Separar responsabilidades
- Aplicar principios de diseño
@explica
**MVC** separa modelo, vista y controlador. **Por capas**: rutas/controladores → servicios (reglas) → repositorios (datos). **Clean Architecture**: las reglas no dependen de detalles como la base de datos.

**SOLID**: responsabilidad única; abierto a extensión, cerrado a modificación; sustitución de Liskov; interfaces pequeñas; invertir dependencias.

**NestJS** ofrece módulos, controladores y servicios con inyección de dependencias. **Logging**: registros estructurados, sin secretos.
@sirve
Para cambiar sin miedo.
@porque
El código vive más que su primera versión.
@como
Las capas externas dependen de las internas; los detalles se conectan al arrancar.
@diario
Un enchufe estándar: cambias la lámpara sin rehacer la instalación.
@codigo js
const crearServicio = (repo) => ({ ## Recibe la dependencia.
  async registrar(correo) { ## Regla de negocio.
    if (await repo.existe(correo)) throw new Error("Ya existe"); ## No sabe qué base hay.
    return repo.guardar({ correo }); ## Delega el guardado.
  },
});
const servicio = crearServicio({ existe: async () => false, guardar: async (u) => u }); ## Repositorio de prueba.
@guiado
Refactoriza una ruta grande.
- Marca validación, regla y datos.
- Extrae la regla a un servicio.
- Extrae el acceso a datos.
- Prueba el servicio sin base.
@solo
Encuentra una función con dos responsabilidades y sepárala.
@proyecto
Reorganiza tu API por capas con pruebas del servicio.
@errores
- Capas que solo reenvían :: Añade estructura cuando resuelva algo.
- Abstraer demasiado pronto :: Espera a ver el patrón.
@terminos
- layer :: capa :: Nivel de responsabilidad.
- dependency injection :: inyección de dependencias :: Recibir lo que se usa.
- refactor :: refactorizar :: Mejorar sin cambiar el resultado.
@resumen
- Reglas separadas de detalles.
- La arquitectura justa.
@recursos
- NestJS: Documentación :: https://docs.nestjs.com/
@quiz
? ¿Dónde va una regla de negocio?
* En el servicio
- En la ruta
- En el CSS
~ Se reutiliza y prueba.
? La S de SOLID es…
* Responsabilidad única
- Seguridad
- Servidor
~ Un motivo para cambiar.
@examen
? Invertir dependencias significa…
* Depender de abstracciones
- Copiar código
- Usar herencia
~ Los detalles se conectan fuera.
? ¿Qué no debe aparecer en logs?
* Contraseñas
- Fechas
- Códigos de estado
~ Son secretos.
? ¿Qué hace un controlador?
* Traduce HTTP a llamadas al servicio
- Guarda en la base
- Da estilo
~ Es la frontera.
? Refactorizar cambia…
* La estructura, no el comportamiento
- El resultado
- La base
~ Las pruebas lo confirman.

=== sql-con-postgresql
# SQL: consultar y modificar | 55 | sql-seleccionar-columnas,sql-filtrar-por-ciudad,sql-pedidos-con-nombre
@objetivos
- Consultar, filtrar, agrupar y unir
- Modificar con seguridad
@explica
Una **base de datos relacional** guarda **tablas**: filas (**registros**) y **columnas** con tipo. **PostgreSQL** es un gestor libre. La **clave primaria** identifica cada fila; la **foránea** apunta a otra tabla.

`SELECT columnas FROM tabla WHERE condición ORDER BY …`. `GROUP BY` agrupa con `COUNT`, `SUM`, `AVG`; `HAVING` filtra grupos. `JOIN` une tablas; `LEFT JOIN` conserva las que no coinciden. Una **subconsulta** va dentro de otra. `INSERT`, `UPDATE` y `DELETE` modifican.
@sirve
Para guardar y preguntar a los datos.
@porque
Los archivos sueltos se repiten y contradicen.
@como
Describes qué quieres; el **planificador** decide cómo obtenerlo.
@diario
Hojas de cálculo relacionadas con reglas que nadie puede saltarse.
@codigo sql
SELECT c.nombre, SUM(p.total) AS gastado ## Columnas y suma.
FROM clientes c ## Tabla con alias c.
JOIN pedidos p ON p.cliente_id = c.id ## Une por la clave.
WHERE p.estado = 'pagado' ## Filtra filas.
GROUP BY c.nombre ## Un grupo por cliente.
HAVING SUM(p.total) > 50 ## Filtra grupos.
ORDER BY gastado DESC; ## De mayor a menor.
@guiado
Practica en el editor libre SQL.
- Crea una tabla con CREATE TABLE.
- Inserta tres filas.
- Filtra con WHERE.
- Cuenta con GROUP BY.
@solo
Escribe la consulta del cliente que más gastó.
@proyecto
Base de una biblioteca con 8 consultas útiles.
@errores
- UPDATE sin WHERE :: Cambia todo; pruébalo con SELECT.
- = NULL :: Usa IS NULL.
@terminos
- primary key :: clave primaria :: Identifica la fila.
- foreign key :: clave foránea :: Apunta a otra tabla.
- query :: consulta :: Pregunta a los datos.
@resumen
- WHERE filtra filas; HAVING, grupos.
- JOIN por claves.
@recursos
- PostgreSQL: Tutorial :: https://www.postgresql.org/docs/current/tutorial.html
@quiz
? ¿Qué filtra después de agrupar?
* HAVING
- WHERE
- ORDER BY
~ WHERE actúa antes.
? ¿Qué JOIN conserva filas sin pareja?
* LEFT JOIN
- INNER JOIN
- SELF JOIN
~ Conserva la izquierda.
@examen
? DELETE FROM t; hace…
* Borra todas las filas
- Borra la tabla
- Nada
~ Falta WHERE.
? COUNT(*) cuenta…
* Filas
- Columnas
- Tablas
~ Incluye nulos.
? ¿Cómo comparar con nulo?
* IS NULL
- = NULL
- == NULL
~ NULL es desconocido.
? ¿Qué hace DISTINCT?
* Quita filas repetidas
- Ordena
- Une
~ En el resultado.

=== diseno-y-rendimiento
# Modelar, indexar y proteger | 50 | sql-crear-una-tabla,sql-crear-un-indice
@objetivos
- Diseñar tablas normalizadas
- Usar índices, vistas y transacciones
@explica
**Relaciones**: 1 a N (clave foránea en el lado N), N a M (tabla intermedia), 1 a 1. **Normalizar**: un dato en un solo lugar. 1FN valores simples; 2FN depende de toda la clave; 3FN de nada más que la clave.

Un **índice** acelera búsquedas y encarece escrituras. Una **vista** es una consulta con nombre. Una **transacción** agrupa cambios: todo o nada (**ACID**). Optimiza con `EXPLAIN ANALYZE`. **Seguridad**: mínimo privilegio, consultas parametrizadas y copias.
@sirve
Para datos correctos y rápidos.
@porque
Un dato repetido acaba siendo contradictorio.
@como
El índice B-tree es un árbol ordenado: descarta gran parte en cada paso.
@diario
Índice de un libro: no lees todo para encontrar un tema.
@codigo sql
BEGIN; ## Inicia la transacción.
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1; ## Resta.
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2; ## Suma.
COMMIT; ## Confirma ambos; ROLLBACK los desharía.
@guiado
Modela una escuela.
- Tablas alumnos y cursos.
- Tabla inscripciones con dos claves foráneas.
- Restricción única por alumno y curso.
@solo
Normaliza una hoja con cliente, teléfono, producto y precio repetidos.
@proyecto
Modelo de facturación con diagrama y restricciones.
@errores
- Índice en todo :: Cada uno cuesta; mide.
- Dinero en decimal flotante :: Usa numeric o centavos.
@terminos
- index :: índice :: Acelera búsquedas.
- transaction :: transacción :: Todo o nada.
- normalization :: normalización :: Evitar repetición.
@resumen
- Las restricciones protegen los datos.
- EXPLAIN antes de optimizar.
@recursos
- PostgreSQL: Índices :: https://www.postgresql.org/docs/current/indexes.html
@quiz
? ¿Cómo se modela N a M?
* Con una tabla intermedia
- Con una columna de texto
- Con una vista
~ Dos claves foráneas.
? ¿Qué hace ROLLBACK?
* Deshace la transacción
- La confirma
- Crea un índice
~ Nada queda aplicado.
@examen
? ¿Coste de un índice?
* Escrituras más lentas y espacio
- Ninguno
- Pierde datos
~ Se actualiza siempre.
? ¿Qué guarda una vista normal?
* La consulta
- Los datos
- Un archivo
~ La materializada guarda datos.
? ¿La A de ACID?
* Atomicidad
- Acceso
- Arreglo
~ Todo o nada.
? ¿Dónde va la clave foránea en 1 a N?
* En el lado N
- En el lado 1
- En ambas
~ Cada N apunta a su 1.

=== mysql-mongodb-y-orm
# MySQL, MongoDB y ORM | 45
@objetivos
- Comparar bases
- Usar un ORM con criterio
@explica
**MySQL** es relacional como PostgreSQL: cambian detalles (`AUTO_INCREMENT`, comillas invertidas, funciones) y conviene usar InnoDB.

**MongoDB** guarda **documentos** parecidos a JSON en **colecciones**. CRUD: `insertOne`, `find`, `updateOne`, `deleteOne`. **Agregaciones**: etapas como `$match`, `$group`. Las relaciones se **incrustan** o se **referencian**. También tiene índices.

Un **ORM** traduce objetos a SQL. **Prisma**: esquema propio, cliente generado. **Drizzle**: cercano a SQL. Las **migraciones** versionan el esquema.
@sirve
Para elegir según los datos y no por moda.
@porque
No todos los datos tienen la misma forma ni el mismo uso.
@como
El ORM genera SQL parametrizado; si pides relaciones en un ciclo aparece el problema **N+1**.
@diario
Relacional: archivador con formularios fijos. Documentos: carpetas con fichas completas.
@codigo js
const pipeline = [ ## Etapas de agregación de MongoDB.
  { $match: { estado: "pagado" } }, ## Filtra documentos.
  { $group: { _id: "$cliente", total: { $sum: "$total" } } }, ## Agrupa y suma.
];
const usuarios = await prisma.usuario.findMany({ include: { pedidos: true } }); ## Prisma trae la relación junta.
@guiado
Compara modelos para un blog.
- Dibuja tablas.
- Dibuja un documento con comentarios.
- Imagina un millón de comentarios: ¿qué cambia?
@solo
Escribe un modelo Prisma Usuario 1-N Pedido.
@proyecto
Migra tu CRUD a Prisma con migraciones.
@errores
- MongoDB por no diseñar :: También exige diseño.
- Consultas dentro de un ciclo :: Usa include o IN.
@terminos
- document :: documento :: Registro tipo JSON.
- migration :: migración :: Cambio de esquema versionado.
- ORM :: mapeo objeto-relacional :: Objetos y SQL.
@resumen
- Relacional por defecto; documentos con motivo.
- Conoce el SQL que genera tu ORM.
@recursos
- Prisma: Documentación :: https://www.prisma.io/docs
- MongoDB: Manual :: https://www.mongodb.com/docs/manual/
@quiz
? ¿Qué es una migración?
* Un cambio de esquema versionado
- Una copia
- Un índice
~ Se aplica en orden.
? MongoDB guarda…
* Documentos en colecciones
- Filas en tablas
- Solo texto
~ Parecidos a JSON.
@examen
? ¿Qué es N+1?
* Una consulta por cada fila
- Un índice
- Un error de sintaxis
~ Carga la relación junta.
? ¿Cuándo incrustar un documento?
* Si se lee siempre junto y es acotado
- Siempre
- Nunca
~ Si crece sin límite, referencia.
? ¿Autoincremento en MySQL?
* AUTO_INCREMENT
- GROW
- NEXT
~ En PostgreSQL: IDENTITY.
? $group sirve para…
* Agrupar y calcular
- Borrar
- Indexar
~ Como GROUP BY.

=== diseno-de-apis
# APIs REST bien hechas | 45 | api-respuesta-paginada,api-filtros-por-consulta
@objetivos
- Diseñar recursos REST
- Documentar con OpenAPI
@explica
**REST** organiza **recursos** con direcciones: `/productos/5`. El método expresa la acción (**CRUD**). **JSON** es el formato y **HTTPS** cifra.

**Paginación**: por página o por cursor. **Filtros**: `?estado=activo&orden=-fecha`. Errores con forma estable. **OpenAPI/Swagger** describe la API y permite probarla.
@sirve
Para que otros programas usen el tuyo sin preguntarte.
@porque
Sin convenciones cada API se aprende desde cero.
@como
Cada solicitud lleva todo lo necesario (sin estado); el servidor responde con código y cuerpo.
@diario
Menú con secciones y códigos: todos piden igual.
@codigo http
GET /productos?pagina=2&categoria=libros ## Lista filtrada y paginada.
POST /productos ## Crea; responde 201.
PATCH /productos/5 ## Modifica parte.
DELETE /productos/5 ## Borra; responde 204.
@guiado
Diseña la API de una biblioteca.
- Lista recursos.
- Escribe rutas y métodos.
- Define errores.
- Decide paginación.
@solo
Corrige: GET /borrarLibro?id=5.
@proyecto
API propia documentada con OpenAPI y probada.
@errores
- Verbos en la ruta :: Usa sustantivos y métodos.
- Responder 200 con error :: Usa el código correcto.
@terminos
- resource :: recurso :: Cosa con dirección.
- pagination :: paginación :: Entregar por partes.
- payload :: cuerpo :: Datos enviados.
@resumen
- Sustantivos en rutas, verbos en métodos.
- Pagina toda lista que crece.
@recursos
- OpenAPI: Aprender :: https://learn.openapis.org/
@quiz
? ¿Ruta correcta para borrar?
* DELETE /libros/5
- GET /borrar/5
- POST /libros/borrar
~ El método dice la acción.
? ¿Qué describe OpenAPI?
* La API: rutas, datos y respuestas
- La base
- El CSS
~ Genera documentación.
@examen
? ¿Código tras borrar sin cuerpo?
* 204
- 500
- 302
~ No Content.
? ¿Qué método no debe modificar?
* GET
- POST
- PATCH
~ Es seguro.
? ¿Ventaja del cursor?
* Estable si entran datos nuevos
- Números de página
- No usa orden
~ Evita saltos.
? Datos inválidos del cliente:
* 400
- 500
- 200
~ Es culpa de la solicitud.

=== integraciones
# Integrar servicios externos | 45 | api-cors-permitido,api-webhook-idempotente
@objetivos
- Usar claves, CORS y webhooks
- Probar APIs
@explica
**API key** identifica al programa; **JWT/OAuth** al usuario. Las claves viven en el servidor.

**CORS**: el navegador bloquea leer respuestas de otro **origen** salvo que el servidor lo permita. No protege al servidor.

**Webhook**: otro sistema te avisa con una solicitud; verifica su **firma** y sé **idempotente**. **Postman** e **Insomnia** prueban APIs.
@sirve
Para pagos, correos, mapas o IA.
@porque
No conviene construir todo.
@como
Tu servidor llama con tiempo límite, reintentos con espera creciente y registro.
@diario
Webhook: te llaman cuando llega el paquete en vez de preguntar cada hora.
@codigo js
const res = await fetch(url, { ## Llamada desde el servidor.
  headers: { Authorization: `Bearer ${process.env.API_KEY}` }, ## Clave fuera del código.
  signal: AbortSignal.timeout(5000), ## Máximo 5 segundos.
});
if (!res.ok) throw new Error(`Servicio externo: ${res.status}`); ## Trata el fallo.
@guiado
Consume una API pública.
- Lee su documentación.
- Prueba en Postman.
- Llama desde tu servidor.
- Simula un fallo.
@solo
Explica por qué una clave en React es pública.
@proyecto
Sistema con React, API y PostgreSQL que consulta un servicio externo.
@errores
- Clave en el frontend :: Cualquiera la ve.
- Reintentar sin límite :: Espera creciente y máximo.
@terminos
- CORS :: intercambio entre orígenes :: Permiso del navegador.
- webhook :: aviso HTTP :: Te llaman a ti.
- idempotent :: idempotente :: Repetir no cambia el resultado.
@resumen
- Claves solo en el servidor.
- Verifica y tolera webhooks repetidos.
@recursos
- MDN: CORS :: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/CORS
@quiz
? ¿Quién aplica CORS?
* El navegador
- PostgreSQL
- El DNS
~ Un programa propio no lo aplica.
? ¿Dónde va una API key secreta?
* En el servidor
- En React
- En la URL
~ El navegador es público.
@examen
? Un webhook llega dos veces. Debes…
* Procesarlo una sola vez
- Procesarlo dos
- Apagar
~ Idempotencia por id.
? ¿Cómo sabes que un webhook es auténtico?
* Verificando la firma
- Por la hora
- Por el tamaño
~ Usa el secreto compartido.
? ¿Qué es un origen?
* Protocolo, dominio y puerto
- Solo el dominio
- La IP
~ Los tres deben coincidir.
? ¿Por qué poner tiempo límite?
* Para no quedar esperando sin fin
- Para ahorrar CSS
- Por CORS
~ Los servicios fallan.
