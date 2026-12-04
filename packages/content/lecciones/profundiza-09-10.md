=== sql-con-postgresql
# Filtrar, ordenar, agrupar y paginar | 55 | sql-sin-ciudad,sql-ordenar-pedidos,sql-limite-de-resultados,sql-rango-de-salarios,sql-buscar-por-patron,sql-contar-por-departamento,sql-departamentos-caros,sql-total-por-estado,sql-reemplazar-nulos
@objetivos
- Filtrar con condiciones combinadas, rangos, patrones y nulos
- Ordenar y limitar resultados
- Resumir datos con funciones de agregación, GROUP BY y HAVING
@explica
Una consulta `SELECT` se lee en este orden lógico, aunque se escriba distinto:
1. `FROM`: de qué tabla.
2. `WHERE`: qué filas conservar.
3. `GROUP BY`: cómo agruparlas.
4. `HAVING`: qué grupos conservar.
5. `SELECT`: qué columnas mostrar.
6. `ORDER BY`: en qué orden.
7. `LIMIT` y `OFFSET`: cuántas filas y desde dónde.

En `WHERE` combinas condiciones con `AND`, `OR` y `NOT`. `BETWEEN a AND b` incluye ambos extremos. `LIKE 'Ana%'` busca patrones (`%` cualquier texto, `_` un carácter); `ILIKE` ignora mayúsculas.

**NULL** significa «desconocido». Nada es igual a NULL, ni siquiera NULL: se pregunta con `IS NULL` o `IS NOT NULL`. `COALESCE(columna, 'valor')` sustituye los nulos al mostrar.

Las **funciones de agregación** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) resumen muchas filas en una. Con `GROUP BY` obtienes un resumen por grupo. `WHERE` filtra filas **antes** de agrupar; `HAVING` filtra grupos **después**.
@sirve
Para responder preguntas de negocio: ventas por mes, clientes sin pedidos, productos más caros.
@porque
Traer todas las filas al servidor y filtrarlas en JavaScript es lento y gasta memoria. La base de datos está optimizada para hacerlo.
@como
PostgreSQL convierte la consulta en un **plan**: decide si recorrer la tabla completa o usar un índice, y en qué orden unir. Con `EXPLAIN` puedes ver ese plan.
@diario
Una hoja de cálculo de gastos: filtras por mes (WHERE), agrupas por categoría (GROUP BY), te quedas con las categorías de más de 100 (HAVING) y las ordenas de mayor a menor (ORDER BY).
@codigo sql
SELECT departamento, COUNT(*) AS personas, ROUND(AVG(salario)) AS promedio ## Resumen por grupo.
FROM empleados
WHERE activo AND fecha_ingreso >= '2024-01-01' ## Filtra filas antes de agrupar.
GROUP BY departamento ## Un resultado por departamento.
HAVING COUNT(*) >= 3 ## Filtra grupos después de agrupar.
ORDER BY promedio DESC ## De mayor a menor promedio.
LIMIT 5; ## Solo los cinco primeros.
@guiado
Vas a construir una consulta paso a paso en el editor libre.
- Crea una tabla ventas con producto, categoría, monto y fecha, e inserta diez filas.
- Muestra todas las ventas de una categoría.
- Calcula el total por categoría con GROUP BY.
- Quédate solo con las categorías cuyo total supere 100, ordenadas de mayor a menor.
@solo
Muestra los tres productos más vendidos del último mes con su cantidad total, sin contar las ventas anuladas.
@proyecto
Un informe de una tienda: ventas por mes, ticket promedio, mejores clientes y productos sin ventas.
@errores
- WHERE columna = NULL :: Usa IS NULL.
- Usar WHERE con una función de agregación :: Para filtrar grupos usa HAVING.
- Columnas en SELECT que no están en GROUP BY ni agregadas :: Agrúpalas o agrégalas.
@terminos
- aggregate function :: función de agregación :: Calcula un valor a partir de muchas filas.
- GROUP BY :: agrupar por :: Forma grupos de filas con el mismo valor.
- HAVING :: teniendo :: Filtra grupos ya formados.
- NULL :: nulo :: Valor desconocido o ausente.
@resumen
- FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY y LIMIT.
- NULL se compara con IS NULL.
- WHERE filtra filas; HAVING filtra grupos.
@recursos
- PostgreSQL: Consultas :: https://www.postgresql.org/docs/current/queries.html
@quiz
? ¿Cómo buscas las filas sin teléfono?
* WHERE telefono IS NULL
- WHERE telefono = NULL
- WHERE telefono == ''
~ NULL no es igual a nada; se pregunta con IS.
? ¿Qué filtra HAVING?
* Grupos ya formados
- Filas antes de agrupar
- Columnas
~ Se aplica después de GROUP BY.
? ¿Qué devuelve COUNT(*) con GROUP BY ciudad?
* Cuántas filas hay en cada ciudad
- Cuántas ciudades hay
- El total de filas de la tabla
~ Una fila de resultado por grupo.

# JOIN, subconsultas y modificar datos | 55 | sql-clientes-sin-pedidos,sql-empleado-y-jefe,sql-sobre-el-promedio,sql-mejor-de-cada-area,sql-registrar-un-cliente,sql-marcar-como-pagado,sql-borrar-con-condicion,sql-aumento-selectivo
@objetivos
- Combinar tablas con INNER JOIN y LEFT JOIN
- Usar subconsultas para comparar con un valor calculado
- Insertar, actualizar y borrar filas sin accidentes
@explica
Los datos relacionados se guardan en tablas distintas unidas por **claves**: `pedidos.cliente_id` apunta a `clientes.id`. Para verlos juntos se usa **JOIN**:
- `INNER JOIN`: solo las filas que tienen pareja en ambas tablas.
- `LEFT JOIN`: todas las de la izquierda, y NULL donde no hay pareja. Sirve para encontrar «clientes sin pedidos».

Una tabla se puede unir **consigo misma** (*self join*), por ejemplo para unir cada empleado con su jefe, usando alias distintos.

Una **subconsulta** es una consulta dentro de otra: «empleados que ganan más que el promedio» compara con `(SELECT AVG(salario) FROM empleados)`.

Para modificar:
- `INSERT INTO tabla (columnas) VALUES (...)` añade filas.
- `UPDATE tabla SET columna = valor WHERE ...` cambia filas.
- `DELETE FROM tabla WHERE ...` borra filas.

`UPDATE` y `DELETE` **sin WHERE** afectan a **toda la tabla**. Antes de ejecutarlos, prueba el mismo WHERE en un SELECT. `RETURNING` devuelve las filas afectadas.
@sirve
Para mostrar información completa (pedido con nombre del cliente) y mantener los datos al día.
@porque
Repetir el nombre del cliente en cada pedido provoca inconsistencias cuando cambia. Guardarlo una vez y unirlo al consultar evita el problema.
@como
Para unir, PostgreSQL elige entre recorrer una tabla buscando en la otra con un índice (*nested loop*), construir una tabla hash con una de ellas (*hash join*) u ordenar ambas y mezclarlas (*merge join*), según el tamaño.
@diario
La lista de invitados de una boda y la lista de mesas: el JOIN dice quién se sienta en cada mesa; el LEFT JOIN muestra también los invitados que aún no tienen mesa.
@codigo sql
SELECT c.nombre, COUNT(p.id) AS pedidos ## Cuenta pedidos; p.id es NULL si no hay.
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id ## Conserva clientes sin pedidos.
GROUP BY c.id, c.nombre
ORDER BY pedidos DESC;
UPDATE pedidos SET estado = 'pagado' ## Cambia filas existentes.
WHERE id = 42 AND estado = 'pendiente' ## Siempre con WHERE.
RETURNING id, estado; ## Devuelve lo que cambió.
@guiado
Vas a encontrar clientes sin pedidos.
- Crea las tablas clientes y pedidos con algunas filas.
- Únelas con INNER JOIN y observa quién falta.
- Cambia a LEFT JOIN y mira los NULL.
- Añade WHERE p.id IS NULL para quedarte con los clientes sin pedidos.
@solo
Muestra el producto más caro de cada categoría usando una subconsulta.
@proyecto
Un esquema de biblioteca con libros, socios y préstamos: libros prestados ahora, socios con retrasos y libros nunca prestados.
@errores
- UPDATE o DELETE sin WHERE :: Prueba antes el WHERE con un SELECT.
- Usar INNER JOIN cuando necesitas los que no tienen pareja :: Usa LEFT JOIN.
- COUNT(*) con LEFT JOIN :: Cuenta también la fila vacía; usa COUNT(columna_de_la_derecha).
@terminos
- foreign key :: clave foránea :: Columna que apunta a la clave de otra tabla.
- JOIN :: unión :: Combinación de filas de varias tablas.
- subquery :: subconsulta :: Consulta dentro de otra.
- RETURNING :: devolviendo :: Devuelve las filas modificadas.
@resumen
- INNER JOIN para parejas; LEFT JOIN para incluir a los que no tienen.
- Las subconsultas comparan con valores calculados.
- UPDATE y DELETE siempre con WHERE.
@recursos
- PostgreSQL: Uniones entre tablas :: https://www.postgresql.org/docs/current/tutorial-join.html
@quiz
? ¿Qué JOIN usas para listar clientes aunque no tengan pedidos?
* LEFT JOIN
- INNER JOIN
- Ninguno
~ Conserva todas las filas de la tabla izquierda.
? ¿Qué pasa con DELETE FROM pedidos; sin WHERE?
* Se borran todas las filas
- No se borra nada
- PostgreSQL pide confirmación
~ Sin WHERE afecta a toda la tabla.
? Con LEFT JOIN, ¿cómo cuentas pedidos sin contar la fila vacía?
* COUNT(p.id)
- COUNT(*)
- SUM(1)
~ COUNT de una columna ignora los NULL.

@examen
? ¿En qué se diferencia HAVING de WHERE?
* HAVING filtra grupos después de GROUP BY
- Son iguales
- HAVING ordena
~ WHERE filtra filas antes de agrupar.
? ¿Qué devuelve un LEFT JOIN?
* Todas las filas de la izquierda, con o sin pareja
- Solo las que tienen pareja
- Todas las de la derecha
~ Las columnas sin pareja quedan en NULL.
? ¿Qué hace un UPDATE sin WHERE?
* Modifica todas las filas
- Nada
- Solo la primera
~ Escribe siempre el WHERE primero.

=== diseno-y-rendimiento
# Modelar datos y normalizar | 50 | sql-crear-una-tabla
@objetivos
- Pasar de un problema a tablas, columnas y relaciones
- Elegir tipos y restricciones adecuadas
- Aplicar las tres primeras formas normales
@explica
Modelar es decidir **qué cosas** guardas (entidades), **qué sabes** de ellas (atributos) y **cómo se relacionan**:
- **Uno a muchos**: un cliente tiene muchos pedidos. La clave foránea va en el lado «muchos».
- **Muchos a muchos**: un pedido tiene muchos productos y un producto aparece en muchos pedidos. Se resuelve con una **tabla intermedia** (`pedido_productos`) que guarda también la cantidad y el precio de ese momento.
- **Uno a uno**: poco frecuente, por ejemplo un perfil separado del usuario.

Las **restricciones** hacen que la base rechace datos imposibles: `NOT NULL`, `UNIQUE`, `CHECK (precio >= 0)`, `REFERENCES` (clave foránea) y `PRIMARY KEY`.

**Normalizar** evita repetir información:
- **1FN**: cada celda guarda un solo valor (nada de «rojo, azul» en una columna).
- **2FN**: cada columna depende de toda la clave, no de una parte.
- **3FN**: ninguna columna depende de otra columna que no sea la clave (la ciudad no se deduce del código postal guardado en la misma tabla).

A veces se **desnormaliza** a propósito para leer más rápido, sabiendo que hay que mantener la copia.
@sirve
Para que los datos sigan siendo correctos durante años y las consultas sean simples.
@porque
Un mal modelo se paga para siempre: duplicados, datos contradictorios y migraciones dolorosas.
@como
Las restricciones se comprueban en cada escritura. Si una falla, la operación completa se rechaza y la base queda como estaba.
@diario
Una agenda de papel donde escribes la dirección de tu amiga en cada cita: si se muda, tendrás que corregir cien páginas. Mejor una sola ficha con su dirección y las citas que la mencionan.
@codigo sql
CREATE TABLE productos (
  id serial PRIMARY KEY, ## Identificador único.
  nombre text NOT NULL, ## Obligatorio.
  precio numeric(10,2) NOT NULL CHECK (precio >= 0) ## Nunca negativo; numeric para dinero.
);
CREATE TABLE pedido_productos ( ## Tabla intermedia muchos a muchos.
  pedido_id int REFERENCES pedidos(id) ON DELETE CASCADE,
  producto_id int REFERENCES productos(id),
  cantidad int NOT NULL CHECK (cantidad > 0),
  precio_unitario numeric(10,2) NOT NULL, ## Precio en el momento de la compra.
  PRIMARY KEY (pedido_id, producto_id)
);
@guiado
Vas a modelar una escuela.
- Escribe las entidades: estudiantes, cursos, profesores e inscripciones.
- Decide qué relaciones son uno a muchos y cuáles muchos a muchos.
- Dibuja las tablas con sus claves.
- Añade una restricción CHECK a la nota.
@solo
Normaliza una tabla de pedidos que tiene nombre, email y dirección del cliente repetidos en cada fila.
@proyecto
Diseña el modelo completo de una plataforma de reservas de canchas deportivas, con horarios, pagos y cancelaciones.
@errores
- Guardar dinero en float :: Usa numeric o enteros en céntimos.
- Listas separadas por comas en una columna :: Crea una tabla relacionada.
- No guardar el precio en el momento de la compra :: Copia el precio en la línea del pedido.
@terminos
- entity :: entidad :: Cosa sobre la que se guardan datos.
- primary key :: clave primaria :: Identifica cada fila de forma única.
- normalization :: normalización :: Eliminar repeticiones del modelo.
- constraint :: restricción :: Regla que la base de datos obliga a cumplir.
@resumen
- Entidades, atributos y relaciones.
- Muchos a muchos con tabla intermedia.
- Restricciones para que la base rechace lo imposible.
@recursos
- PostgreSQL: Restricciones :: https://www.postgresql.org/docs/current/ddl-constraints.html
@quiz
? ¿Cómo se modela «un estudiante cursa muchas materias y una materia tiene muchos estudiantes»?
* Con una tabla intermedia
- Con una columna de materias separadas por comas
- Repitiendo al estudiante por materia
~ La tabla intermedia guarda cada pareja.
? ¿Qué tipo usar para precios?
* numeric
- float
- text
~ float tiene errores de redondeo.
? ¿Qué restricción impide precios negativos?
* CHECK (precio >= 0)
- UNIQUE
- NOT NULL
~ CHECK valida una condición en cada fila.

# Índices, transacciones y vistas | 50 | sql-crear-un-indice,sql-crear-una-vista,sql-transferencia-atomica
@objetivos
- Crear índices y comprobar con EXPLAIN que se usan
- Agrupar operaciones en transacciones atómicas
- Simplificar consultas repetidas con vistas
@explica
Un **índice** es como el índice de un libro: permite encontrar filas sin leer la tabla entera. Conviene en columnas que usas para buscar, unir u ordenar (`WHERE email = ...`, claves foráneas). Cada índice **ralentiza las escrituras** y ocupa espacio: no se indexa todo.

`EXPLAIN ANALYZE` ejecuta la consulta y muestra el plan real: si ves `Seq Scan` en una tabla grande con un filtro muy selectivo, probablemente falta un índice.

Una **transacción** agrupa varias operaciones en una unidad **atómica**: o se aplican todas o ninguna. Una transferencia resta de una cuenta y suma a otra; si falla a la mitad, el dinero no puede desaparecer. Se escribe entre `BEGIN` y `COMMIT` (o `ROLLBACK` para deshacer). Las propiedades **ACID** garantizan atomicidad, consistencia, aislamiento y durabilidad.

Una **vista** guarda una consulta con nombre. Se consulta como una tabla y simplifica informes repetidos. Una vista materializada guarda además el resultado y se refresca cuando lo pides.
@sirve
Para que la aplicación siga siendo rápida con millones de filas y que nunca quede a medias una operación importante.
@porque
Sin índices, cada búsqueda recorre toda la tabla. Sin transacciones, un corte de luz deja datos inconsistentes.
@como
Los índices normales de PostgreSQL son árboles B: mantienen los valores ordenados para encontrar uno en pocos saltos. Las transacciones usan un registro previo (WAL): los cambios se anotan antes de aplicarse, así se pueden repetir o deshacer tras un fallo.
@diario
El índice alfabético de un diccionario (índice) y una mudanza en la que no entregas las llaves del piso viejo hasta tener las del nuevo (transacción).
@codigo sql
CREATE INDEX pedidos_cliente_idx ON pedidos (cliente_id); ## Acelera buscar pedidos por cliente.
EXPLAIN ANALYZE SELECT * FROM pedidos WHERE cliente_id = 7; ## Comprueba que se usa el índice.
BEGIN; ## Empieza la transacción.
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1 AND saldo >= 100;
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
COMMIT; ## Ambas o ninguna.
CREATE VIEW ventas_por_mes AS SELECT date_trunc('month', fecha) AS mes, SUM(total) AS total FROM pedidos GROUP BY 1; ## Consulta con nombre.
@guiado
Vas a medir el efecto de un índice.
- Crea una tabla y llénala con 100000 filas usando generate_series.
- Ejecuta EXPLAIN ANALYZE de una búsqueda por una columna y anota el tiempo.
- Crea un índice en esa columna.
- Repite la consulta y compara el plan y el tiempo.
@solo
Escribe la transacción de una compra: crear el pedido, descontar el stock y fallar si no hay suficiente.
@proyecto
Optimiza las cinco consultas más frecuentes de tu proyecto con índices y documenta el antes y el después con EXPLAIN.
@errores
- Indexar todas las columnas :: Cada índice ralentiza escrituras; indexa lo que consultas.
- Operaciones relacionadas sin transacción :: Agrúpalas entre BEGIN y COMMIT.
- Transacciones que esperan a una API externa :: Mantenlas cortas; llama a la API fuera.
@terminos
- index :: índice :: Estructura para encontrar filas rápido.
- query plan :: plan de consulta :: Estrategia que elige la base de datos.
- transaction :: transacción :: Grupo de operaciones atómico.
- view :: vista :: Consulta guardada con nombre.
@resumen
- Índices en lo que buscas, comprobados con EXPLAIN.
- Transacciones para operaciones que van juntas.
- Vistas para consultas repetidas.
@recursos
- PostgreSQL: Índices :: https://www.postgresql.org/docs/current/indexes.html
- PostgreSQL: Transacciones :: https://www.postgresql.org/docs/current/tutorial-transactions.html
@quiz
? ¿Qué cuesta tener muchos índices?
* Escrituras más lentas y más espacio
- Lecturas más lentas
- Nada
~ Cada escritura actualiza todos los índices.
? Una transferencia falla tras restar de la primera cuenta. Con transacción…
* Se deshace también la resta
- El dinero se pierde
- Se suma igualmente a la segunda
~ Atomicidad: todo o nada.
? ¿Qué muestra EXPLAIN ANALYZE?
* El plan real de la consulta y sus tiempos
- Los datos de la tabla
- Los errores de sintaxis
~ Sirve para encontrar consultas lentas.

@examen
? ¿Qué busca la normalización?
* Evitar datos repetidos
- Hacer las tablas más anchas
- Quitar las claves
~ Cada dato vive en un solo lugar.
? ¿Qué garantiza una transacción?
* Que todas sus operaciones se aplican o ninguna
- Que la consulta sea rápida
- Que no haya índices
~ Es la atomicidad.
? ¿Qué coste tiene un índice?
* Escrituras algo más lentas y más espacio
- Lecturas más lentas
- Ninguno
~ Se mantiene en cada INSERT y UPDATE.

=== mysql-mongodb-y-orm
# Prisma y migraciones | 45 | orm-construir-consulta,orm-orden-de-migraciones
@objetivos
- Describir el modelo de datos en un esquema de Prisma
- Crear y aplicar migraciones versionadas
- Consultar con relaciones evitando el problema N+1
@explica
Un **ORM** (*Object-Relational Mapping*) permite trabajar con la base de datos usando objetos y funciones de tu lenguaje en lugar de escribir SQL a mano. **Prisma** y **Drizzle** son los más usados con TypeScript.

En Prisma describes las tablas en `schema.prisma`. A partir de él genera un cliente con tipos: si escribes mal un campo, el editor te avisa.

Una **migración** es un archivo SQL con un cambio del esquema (crear tabla, añadir columna). Se guardan en el repositorio y se aplican **en orden** en cada entorno. Así desarrollo, pruebas y producción tienen la misma estructura. Nunca se edita una migración ya aplicada: se crea otra.

El **problema N+1** aparece al cargar una lista y, por cada elemento, hacer otra consulta para su relación: 1 consulta para 100 pedidos más 100 para sus clientes. Se evita pidiendo la relación en la misma consulta (`include`).

Un ORM no sustituye saber SQL: cuando una consulta es compleja o lenta, usa SQL directo con parámetros.
@sirve
Para trabajar más rápido con seguridad de tipos y mantener la base de datos sincronizada entre entornos.
@porque
Escribir SQL a mano en todo el código lleva a errores de nombres y a inyecciones. Y cambiar tablas a mano en producción es una receta para el desastre.
@como
Prisma compara tu esquema con el estado de la base y genera el SQL de la diferencia. Guarda en una tabla interna qué migraciones ya se aplicaron, para aplicar solo las nuevas.
@diario
Los planos de una casa (esquema) y el registro de cada reforma con fecha (migraciones): cualquier arquitecto puede reconstruir la casa exactamente igual siguiendo las reformas en orden.
@codigo prisma
model Usuario {
  id      Int      @id @default(autoincrement()) ## Clave primaria automática.
  email   String   @unique ## No se repite.
  pedidos Pedido[] ## Relación uno a muchos.
}
model Pedido {
  id        Int     @id @default(autoincrement())
  total     Decimal
  usuario   Usuario @relation(fields: [usuarioId], references: [id]) ## Clave foránea.
  usuarioId Int
}
@guiado
Vas a crear tu primera migración.
- Instala Prisma y ejecuta npx prisma init.
- Escribe el modelo Usuario en schema.prisma.
- Ejecuta npx prisma migrate dev --name usuarios y abre el SQL generado.
- Añade un campo nombre y crea una segunda migración.
@solo
Escribe con Prisma una consulta que traiga los 10 pedidos más recientes con el nombre de su usuario en una sola consulta.
@proyecto
Pasa tu API de notas a Prisma con migraciones, relaciones usuario-nota y datos de prueba con un script de seed.
@errores
- Editar una migración ya aplicada :: Crea una migración nueva.
- Consultar la relación dentro de un bucle :: Usa include o select en la consulta principal.
- Usar el ORM para informes muy complejos :: Escribe SQL con parámetros cuando haga falta.
@terminos
- ORM :: mapeo objeto-relacional :: Traduce entre objetos y tablas.
- migration :: migración :: Cambio versionado del esquema.
- N+1 problem :: problema N+1 :: Una consulta extra por cada elemento de una lista.
- seed :: datos iniciales :: Script que llena la base con datos de partida.
@resumen
- El esquema describe las tablas; el cliente tiene tipos.
- Migraciones en el repositorio, en orden, sin editar las aplicadas.
- Evita N+1 cargando relaciones en la misma consulta.
@recursos
- Prisma: documentación :: https://www.prisma.io/docs
- Drizzle ORM :: https://orm.drizzle.team
@quiz
? Ya aplicaste una migración y necesitas otro cambio. ¿Qué haces?
* Creas una migración nueva
- Editas la migración aplicada
- Cambias la tabla a mano en producción
~ Las migraciones aplicadas son historia.
? ¿Qué es el problema N+1?
* Hacer una consulta extra por cada elemento de una lista
- Tener una tabla de más
- Un error de numeración
~ Se resuelve cargando la relación en la misma consulta.
? ¿Un ORM elimina la necesidad de saber SQL?
* No, sigue siendo necesario para entender y optimizar
- Sí, por completo
- Solo con Prisma
~ Las consultas complejas se escriben en SQL.

# MongoDB y bases de datos de documentos | 45 | orm-agrupar-documentos,orm-elegir-base-de-datos
@objetivos
- Explicar qué es una base de documentos y en qué se diferencia de una relacional
- Escribir consultas y agregaciones básicas en MongoDB
- Elegir entre PostgreSQL, MySQL y MongoDB según el problema
@explica
**MySQL** es, como PostgreSQL, una base **relacional**: tablas, SQL y transacciones. Las diferencias del día a día son pequeñas (tipos, algunas funciones). Lo aprendido de SQL sirve en ambas.

**MongoDB** es una base de **documentos**: guarda objetos parecidos a JSON en **colecciones**. Un documento puede contener arreglos y objetos anidados, y dos documentos de la misma colección pueden tener campos distintos.

Se consulta con objetos: `db.pedidos.find({ estado: "pagado" })`. Para informes se usa el **pipeline de agregación**: una lista de etapas como `$match` (filtrar), `$group` (agrupar) y `$sort` (ordenar).

¿Cuál elegir?
- **Relacional** cuando los datos están muy relacionados y la consistencia importa: pagos, inventario, reservas. Es la opción por defecto.
- **Documentos** cuando cada elemento se lee entero y su forma varía: catálogos con atributos distintos, registros de eventos, contenido.

PostgreSQL también guarda JSON con el tipo `jsonb`, así que muchas veces no hace falta una segunda base.
@sirve
Para elegir la herramienta adecuada y poder trabajar en proyectos que ya usan una u otra.
@porque
Las bases de documentos nacieron para guardar datos cuya forma cambia mucho y repartirlos entre muchos servidores.
@como
MongoDB guarda los documentos en formato BSON (JSON binario) y también usa índices de árbol B. Unir colecciones es posible con `$lookup`, pero es más caro que un JOIN; por eso se suele **incrustar** lo que se lee junto.
@diario
Un archivador con fichas de distinta forma: la ficha de un libro tiene autor e ISBN; la de una película, director y duración. En una tabla habría muchas columnas vacías.
@codigo js
db.pedidos.aggregate([ ## Pipeline: lista de etapas.
  { $match: { estado: "pagado" } }, ## Filtra documentos.
  { $group: { _id: "$clienteId", total: { $sum: "$total" } } }, ## Agrupa y suma.
  { $sort: { total: -1 } }, ## Ordena de mayor a menor.
  { $limit: 5 }, ## Los cinco primeros.
]);
@guiado
Vas a comparar el mismo dato en dos modelos.
- Escribe un pedido con sus productos como un documento JSON.
- Escribe el mismo pedido repartido en las tablas pedidos y pedido_productos.
- Piensa cómo cambiarías el precio de un producto en cada modelo.
- Anota qué consulta es más simple en cada caso.
@solo
Escribe en pseudocódigo de agregación el total vendido por categoría, solo para pedidos de este año.
@proyecto
Un registro de eventos de tu aplicación en MongoDB, con un informe de errores por día mediante agregación.
@errores
- Elegir MongoDB para evitar diseñar un modelo :: Los documentos también necesitan diseño.
- Copiar datos que cambian a muchos documentos :: Incrusta lo que se lee junto y no cambia.
- Pensar que MySQL y PostgreSQL son muy distintos :: Ambos son relacionales y usan SQL.
@terminos
- document database :: base de datos de documentos :: Guarda objetos completos.
- collection :: colección :: Grupo de documentos, como una tabla.
- aggregation pipeline :: pipeline de agregación :: Etapas que transforman documentos.
- embedding :: incrustar :: Guardar datos relacionados dentro del mismo documento.
@resumen
- Relacional por defecto; documentos cuando la forma varía y se lee entero.
- MongoDB consulta con objetos y agrega con etapas.
- PostgreSQL con jsonb cubre muchos casos mixtos.
@recursos
- MongoDB: Agregación :: https://www.mongodb.com/docs/manual/aggregation/
- MySQL: Referencia :: https://dev.mysql.com/doc/
@quiz
? Un sistema de pagos con saldos y transferencias necesita…
* Una base relacional con transacciones
- Una base de documentos sin esquema
- Archivos JSON
~ La consistencia es lo más importante.
? ¿Qué etapa filtra documentos en un pipeline?
* $match
- $group
- $sort
~ Equivale a WHERE.
? ¿Qué tienen en común MySQL y PostgreSQL?
* Ambas son relacionales y usan SQL
- Ambas guardan documentos
- Ninguna admite transacciones
~ Lo aprendido de SQL sirve en las dos.

@examen
? ¿Qué es una migración?
* Un cambio versionado del esquema de la base de datos
- Una copia de seguridad
- Mover el servidor
~ Se aplican en orden en todos los entornos.
? ¿Cuándo encaja MongoDB?
* Cuando la forma de los datos varía mucho
- Siempre que haya dinero
- Cuando hay muchas relaciones y transacciones
~ La relacional es la opción por defecto.
? ¿Qué genera un ORM como Prisma?
* Consultas parametrizadas y tipos a partir del esquema
- El diseño de la interfaz
- Las contraseñas
~ Escribes objetos; él escribe SQL.

=== diseno-de-apis
# Recursos, verbos y códigos | 45 | api-respuesta-paginada,api-filtros-por-consulta
@objetivos
- Diseñar rutas REST alrededor de recursos
- Elegir método y código de estado correctos
- Paginar, filtrar y ordenar colecciones
@explica
**REST** organiza una API alrededor de **recursos** (sustantivos) y usa los **métodos HTTP** como verbos:

| Acción | Método y ruta | Código |
| --- | --- | --- |
| Listar | GET /productos | 200 |
| Ver uno | GET /productos/7 | 200 o 404 |
| Crear | POST /productos | 201 |
| Reemplazar | PUT /productos/7 | 200 |
| Modificar parte | PATCH /productos/7 | 200 |
| Borrar | DELETE /productos/7 | 204 |

Las rutas usan sustantivos en plural, no verbos: `/productos`, no `/obtenerProductos`. Las relaciones se anidan con moderación: `/clientes/3/pedidos`.

Las colecciones grandes se **paginan**: `?page=2&limit=20` o, mejor para datos que cambian, con un **cursor** (`?after=id_del_ultimo`). La respuesta indica cómo pedir la siguiente página. Los filtros y el orden también van en la query: `?estado=pagado&orden=-fecha`.

Los errores tienen siempre la misma forma, por ejemplo `{ "error": "mensaje" }`, para que el frontend los muestre sin casos especiales.

**Idempotente** significa que repetir la petición deja el mismo resultado: GET, PUT y DELETE lo son; POST no.
@sirve
Para que cualquier persona que use tu API adivine cómo funciona sin leer cien páginas.
@porque
Las API inconsistentes multiplican los errores de integración. Las convenciones de REST son un idioma compartido.
@como
Cada respuesta HTTP lleva un código y cabeceras: `Content-Type` dice el formato, `Location` la URL del recurso creado y `Cache-Control` si se puede guardar en caché.
@diario
Una biblioteca: los libros son recursos con número (id); pedir prestado, devolver o consultar son acciones sobre ese número, no ventanillas distintas con nombres inventados.
@codigo http
GET /api/productos?categoria=libros&orden=-precio&limit=20 HTTP/1.1 ## Filtrar, ordenar y paginar.
HTTP/1.1 200 OK
Content-Type: application/json
{ "datos": [ { "id": 7, "nombre": "Rayuela" } ], "siguiente": "/api/productos?after=7&limit=20" } ## Cómo pedir más.
POST /api/productos HTTP/1.1 ## Crear.
HTTP/1.1 201 Created
Location: /api/productos/8 ## Dónde está lo creado.
@guiado
Vas a diseñar una API sobre papel.
- Elige un dominio: una biblioteca con libros, socios y préstamos.
- Escribe las rutas de cada recurso con su método.
- Asigna el código de éxito y los de error de cada ruta.
- Define el formato de la lista paginada y el del error.
@solo
Diseña las rutas de una API de reservas de un restaurante, incluyendo cancelar una reserva sin inventar verbos en la URL.
@proyecto
Implementa la API de la biblioteca con paginación por cursor, filtros y errores uniformes.
@errores
- Rutas con verbos como /crearUsuario :: Usa POST /usuarios.
- Responder 200 con { error } :: Usa el código de error que corresponde.
- Devolver colecciones enteras sin paginar :: Pagina siempre las colecciones.
@terminos
- resource :: recurso :: Entidad que la API expone.
- idempotent :: idempotente :: Repetirlo no cambia el resultado.
- pagination :: paginación :: Dividir una colección en partes.
- cursor :: cursor :: Marca de dónde continuar la lista.
@resumen
- Recursos en plural; métodos como verbos.
- Códigos de estado precisos y errores con forma única.
- Pagina, filtra y ordena con la query.
@recursos
- MDN: Códigos de estado HTTP :: https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status
@quiz
? ¿Qué ruta crea un producto?
* POST /productos
- GET /crearProducto
- PUT /productos/nuevo
~ Recurso en plural y POST para crear.
? ¿Qué código devuelve un DELETE exitoso sin contenido?
* 204
- 201
- 404
~ No Content.
? ¿Por qué un cursor es mejor que page en datos que cambian?
* No salta ni repite elementos si se insertan filas nuevas
- Es más corto
- Lo exige REST
~ Continúa desde un elemento concreto.

# Documentar y versionar con OpenAPI | 45 | api-validar-contrato,api-version-compatible
@objetivos
- Describir una API con OpenAPI
- Mantener la compatibilidad al evolucionar una API
- Probar la API con herramientas como Postman o curl
@explica
**OpenAPI** es un formato estándar (YAML o JSON) para describir una API: rutas, parámetros, cuerpos, respuestas y errores. A partir de él se generan documentación interactiva (Swagger UI, Scalar), clientes en varios lenguajes y validaciones.

La descripción es un **contrato**: quien usa la API confía en él. Por eso, al evolucionar:
- **Compatible**: añadir un campo opcional, una ruta nueva o un valor nuevo.
- **Incompatible**: quitar o renombrar un campo, cambiar un tipo o hacer obligatorio algo que no lo era.

Los cambios incompatibles requieren una **nueva versión** (`/v2/...` o una cabecera), mantener la anterior un tiempo y avisar con fecha de retirada.

Para probar a mano se usan **Postman**, **Insomnia** o `curl`; para probar automáticamente, pruebas de integración que llamen a la API y comprueben código y forma de la respuesta.
@sirve
Para que el equipo de frontend, otras empresas y tú dentro de un año sepáis exactamente cómo usar la API.
@porque
La documentación escrita a mano se queda vieja. Un contrato del que salen documentación y validaciones se mantiene al día por obligación.
@como
Hay dos enfoques: escribir primero el contrato y generar el código (*design-first*), o generar el contrato desde el código y sus esquemas (*code-first*). Ambos sirven si el contrato se publica y se prueba.
@diario
El contrato de alquiler de un piso: dice qué incluye y qué no. Si el dueño quiere cambiar algo importante, firma un contrato nuevo y te da tiempo para decidir.
@codigo yaml
openapi: 3.1.0
info: { title: API de la biblioteca, version: 1.2.0 } ## Versión del contrato.
paths:
  /libros/{id}:
    get:
      parameters: [{ name: id, in: path, required: true, schema: { type: integer } }] ## Parámetro de ruta.
      responses:
        "200": { description: El libro, content: { application/json: { schema: { $ref: "#/components/schemas/Libro" } } } }
        "404": { description: No existe } ## También se documentan los errores.
@guiado
Vas a probar una API pública.
- Abre una API pública de ejemplo con documentación OpenAPI.
- Llama a una ruta GET con curl o Postman.
- Compara la respuesta con el esquema documentado.
- Provoca un error (id inexistente) y comprueba que también está documentado.
@solo
Clasifica cinco cambios a una API (renombrar campo, añadir ruta, campo opcional nuevo, cambiar tipo, nuevo valor de estado) en compatibles e incompatibles.
@proyecto
Documenta tu API con OpenAPI, publica la documentación interactiva y añade pruebas que validen las respuestas contra el contrato.
@errores
- Renombrar un campo sin nueva versión :: Rompe a los clientes; añade el nuevo y retira el viejo con aviso.
- Documentar solo los casos de éxito :: Documenta también los errores.
- Documentación separada del código :: Genérala o valídala automáticamente.
@terminos
- OpenAPI :: OpenAPI :: Formato estándar para describir APIs HTTP.
- contract :: contrato :: Acuerdo sobre la forma de la API.
- breaking change :: cambio incompatible :: Cambio que rompe a quien ya usa la API.
- deprecation :: obsolescencia :: Aviso de que algo se retirará.
@resumen
- OpenAPI describe la API y genera documentación y clientes.
- Añadir es compatible; quitar o cambiar, no.
- Versiona los cambios incompatibles y avisa.
@recursos
- OpenAPI Initiative :: https://www.openapis.org
@quiz
? ¿Qué cambio es incompatible?
* Renombrar un campo de la respuesta
- Añadir una ruta nueva
- Añadir un campo opcional
~ Los clientes existentes buscan el nombre viejo.
? ¿Qué se puede generar a partir de un documento OpenAPI?
* Documentación interactiva y clientes
- La base de datos
- El diseño de la interfaz
~ Es un contrato legible por máquinas.
? ¿Qué haces antes de retirar la versión 1 de una API?
* Avisar con una fecha y mantenerla un tiempo
- Borrarla sin aviso
- Cambiar su comportamiento en silencio
~ Los clientes necesitan tiempo para migrar.

@examen
? ¿Qué código se devuelve al crear un recurso?
* 201
- 200
- 204
~ Created.
? ¿Qué es un cambio incompatible en una API?
* Quitar o renombrar un campo
- Añadir un campo opcional
- Añadir una ruta
~ Rompe a los clientes existentes.
? ¿Para qué sirve OpenAPI?
* Para describir la API en un documento que leen personas y herramientas
- Para alojar la API
- Para cifrar respuestas
~ Genera documentación, clientes y pruebas.

=== integraciones
# Consumir APIs externas con claves | 45 | api-cors-permitido,integ-reintentos-con-espera
@objetivos
- Llamar a APIs de terceros desde el servidor guardando la clave en secreto
- Manejar tiempos de espera, errores y reintentos
- Entender CORS y cuándo aplica
@explica
Muchas API externas (pagos, mapas, correo, IA) exigen una **clave** (*API key*). La clave identifica tu cuenta y te cobra el uso: **nunca** debe llegar al navegador. La llamada se hace desde **tu servidor**, que guarda la clave en una variable de entorno.

Las API externas fallan: tardan, devuelven 429 (demasiadas peticiones) o 5xx. Una integración robusta:
- Pone un **tiempo límite** a cada llamada.
- **Reintenta** solo los errores temporales (red, 429, 5xx), con espera creciente (*exponential backoff*) y un poco de azar.
- No reintenta errores del cliente (400, 401): repetirlos no los arregla.
- Muestra un mensaje útil cuando todo falla.

**CORS** es una regla del **navegador**: una página solo puede leer respuestas de otro origen si ese servidor lo permite con `Access-Control-Allow-Origin`. No protege tu API de servidores ni de curl; solo controla qué páginas web pueden leerla desde el navegador de una persona.
@sirve
Para añadir funciones potentes (pagos, mapas, IA) sin exponer tus credenciales ni caerte cuando el proveedor falla.
@porque
Una clave filtrada en el JavaScript del navegador se copia en segundos y genera cargos. Y un proveedor lento sin tiempo límite congela tu aplicación.
@como
Antes de ciertas peticiones entre orígenes, el navegador envía una petición previa `OPTIONS` (*preflight*) preguntando qué métodos y cabeceras se permiten. Si la respuesta no lo autoriza, bloquea la petición real.
@diario
Llamar a un proveedor desde la oficina con la tarjeta de la empresa (servidor), en lugar de darle la tarjeta a cada cliente (navegador). Si no contestan, vuelves a llamar al rato, cada vez esperando un poco más.
@codigo js
export async function conReintentos(url, opciones, intentos = 3) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { ...opciones, signal: AbortSignal.timeout(8000) }); ## Tiempo límite.
      if (r.status !== 429 && r.status < 500) return r; ## Éxito o error del cliente: no se reintenta.
      if (i >= intentos - 1) return r;
    } catch (e) { if (i >= intentos - 1) throw e; } ## Error de red: se reintenta.
    await new Promise((ok) => setTimeout(ok, 2 ** i * 500 + Math.random() * 200)); ## Espera creciente con azar.
  }
}
@guiado
Vas a integrar una API pública desde tu servidor.
- Elige una API pública gratuita del clima o de tipos de cambio.
- Crea una ruta en tu servidor que la llame y devuelva solo los datos necesarios.
- Guarda la clave, si la necesita, en .env.
- Desconecta la red y comprueba que tu ruta responde con un mensaje claro.
@solo
Agrega caché de 10 minutos a tu ruta para no llamar a la API externa en cada petición.
@proyecto
Un conversor de monedas que use una API externa desde el servidor, con caché, reintentos y mensaje de error amigable.
@errores
- Poner la API key en el código del frontend :: Llama desde el servidor.
- Reintentar errores 400 :: Solo se reintentan errores temporales.
- Access-Control-Allow-Origin: * con cookies :: Indica el origen exacto.
@terminos
- API key :: clave de API :: Credencial que identifica tu cuenta ante un servicio.
- timeout :: tiempo límite :: Máximo que se espera una respuesta.
- exponential backoff :: espera exponencial :: Reintentos cada vez más espaciados.
- CORS :: intercambio de recursos entre orígenes :: Permiso del navegador para leer otro origen.
@resumen
- Las claves viven en el servidor.
- Tiempo límite y reintentos solo para errores temporales.
- CORS es una regla del navegador, no una protección de la API.
@recursos
- MDN: CORS :: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/CORS
@quiz
? ¿Dónde se usa una API key de pago?
* En el servidor
- En el JavaScript del navegador
- En el HTML
~ En el navegador cualquiera la copia.
? ¿Qué errores conviene reintentar?
* Fallos de red, 429 y 5xx
- 400 y 401
- Todos
~ Son temporales; los del cliente no se arreglan repitiendo.
? ¿CORS impide que alguien llame a tu API con curl?
* No, solo controla lo que puede leer una página en el navegador
- Sí, bloquea cualquier cliente
- Solo si usas HTTPS
~ La protección real es la autenticación.

# Webhooks y eventos | 45 | api-webhook-idempotente,integ-firma-de-webhook
@objetivos
- Recibir webhooks de un servicio externo
- Verificar la firma de cada webhook
- Procesar eventos de forma idempotente
@explica
Un **webhook** es una petición que **otro servicio** hace a tu servidor cuando ocurre algo: un pago confirmado, un correo rebotado, un commit nuevo. En lugar de preguntar cada minuto «¿ya pagó?» (*polling*), te avisan.

Como cualquiera puede llamar a tu URL, cada webhook trae una **firma**: un HMAC del cuerpo calculado con un secreto que solo tú y el proveedor conocéis. Tu servidor recalcula la firma con el **cuerpo original** (sin transformar) y la compara en tiempo constante. Si no coincide, responde 400 y no hace nada.

Los proveedores **reintentan** si no respondes 2xx rápido, así que el mismo evento puede llegar varias veces. Tu procesamiento debe ser **idempotente**: guardas el id de cada evento procesado y, si llega de nuevo, respondes 200 sin repetir la acción.

Responde rápido (en pocos segundos) y deja el trabajo pesado para después, en una cola.
@sirve
Para reaccionar al instante a lo que pasa en otros sistemas, sin consultas constantes.
@porque
El polling desperdicia peticiones y llega tarde. Los webhooks invierten la dirección: avisa quien sabe.
@como
HMAC combina el mensaje y el secreto con una función hash. Sin el secreto no se puede producir una firma válida, y cualquier cambio en el cuerpo produce una firma completamente distinta.
@diario
Un sobre lacrado con el sello del banco (firma): solo lo abres si el sello coincide. Y si el cartero te lo trae dos veces, no pagas dos veces la misma factura (idempotencia).
@codigo js
import { createHmac, timingSafeEqual } from "node:crypto";
app.post("/webhooks/pagos", express.raw({ type: "application/json" }), async (req, res) => { ## Cuerpo original, sin parsear.
  const esperada = createHmac("sha256", process.env.WEBHOOK_SECRETO).update(req.body).digest(); ## Recalcula la firma.
  const recibida = Buffer.from(req.get("x-firma") ?? "", "hex");
  if (recibida.length !== esperada.length || !timingSafeEqual(recibida, esperada)) return res.status(400).end(); ## Comparación en tiempo constante.
  const evento = JSON.parse(req.body);
  const nuevo = await db.evento.createMany({ data: [{ id: evento.id }], skipDuplicates: true }); ## Registra el id.
  if (nuevo.count) await cola.agregar(evento); ## Solo la primera vez.
  res.status(200).end(); ## Responde rápido.
});
@guiado
Vas a recibir un webhook de prueba.
- Crea una ruta POST /webhooks/prueba que registre el cuerpo.
- Usa una herramienta de túnel o el simulador del proveedor para enviarle eventos.
- Envía el mismo evento dos veces y comprueba que solo se procesa una.
- Cambia un carácter del cuerpo y comprueba que la firma falla.
@solo
Explica qué pasaría si procesaras el pago antes de responder y el proveedor reintentara porque tardaste 30 segundos.
@proyecto
Integra un proveedor de pagos en modo de prueba: crea el pago, recibe el webhook firmado y marca el pedido como pagado una sola vez.
@errores
- Parsear el JSON antes de verificar la firma :: Verifica con el cuerpo original.
- Comparar firmas con === :: Usa timingSafeEqual.
- Procesar dos veces un evento repetido :: Guarda los ids procesados.
@terminos
- webhook :: webhook :: Aviso HTTP de un servicio a otro.
- polling :: sondeo :: Preguntar periódicamente si hay cambios.
- HMAC :: código de autenticación de mensajes :: Firma basada en un secreto compartido.
- idempotency :: idempotencia :: Repetir la operación no cambia el resultado.
@resumen
- Un webhook es un aviso que llega a tu servidor.
- Verifica la firma con el cuerpo original.
- Procesa cada evento una sola vez y responde rápido.
@recursos
- Stripe: Webhooks :: https://docs.stripe.com/webhooks
@quiz
? ¿Con qué se calcula la firma de un webhook?
* Con el cuerpo original y un secreto compartido
- Con el JSON ya transformado
- Con la IP del proveedor
~ Cualquier cambio del cuerpo invalida la firma.
? El mismo evento llega dos veces. ¿Qué haces?
* Respondes 200 sin repetir la acción
- Lo procesas de nuevo
- Respondes 500
~ La idempotencia evita cobros duplicados.
? ¿Por qué responder rápido a un webhook?
* Porque el proveedor reintenta si tardas
- Porque es más barato
- No importa
~ El trabajo pesado se deja para una cola.

@examen
? ¿Por qué esperar cada vez más entre reintentos?
* Para dar tiempo al servicio a recuperarse
- Para gastar menos memoria
- Porque lo exige HTTP
~ Es la espera exponencial.
? ¿Cómo sabes que un webhook viene de quien dice?
* Verificando su firma con el secreto compartido
- Por la IP
- Por el User-Agent
~ La firma prueba origen e integridad.
? ¿Por qué un webhook debe ser idempotente?
* Porque puede llegar más de una vez
- Porque es más rápido
- Porque lo pide JSON
~ Procesarlo dos veces no debe duplicar efectos.
