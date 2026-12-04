import { slugify, type ProjectDef } from './types.ts';

type Level = ProjectDef['level'];
interface P { title: string; goal: string; skills: string; req: string; data: string; design: string; dev: string; tests: string }
const list = (s: string) => s.split('|').map((x) => x.trim());

const ARCH: Record<Level, string[]> = {
  INITIAL: ['Separar el proyecto en index.html, styles.css y main.js', 'Escribir funciones puras para los cálculos, separadas de las que tocan la página'],
  BASIC: ['Separar datos, lógica y vista en módulos distintos', 'Decidir dónde se guardan los datos y qué ocurre si están dañados'],
  INTERMEDIATE: ['Dibujar el diagrama de cliente, API y base de datos', 'Separar rutas, servicios y acceso a datos', 'Escribir la tabla de rutas de la API con método, entrada, salida y errores'],
  ADVANCED: ['Dibujar el diagrama de componentes y explicar cada decisión en docs/arquitectura.md', 'Definir capas y reglas de dependencia entre ellas', 'Diseñar roles, permisos y qué datos puede ver cada quien', 'Definir migraciones, copias de seguridad y configuración por entorno'],
};
const DEPLOY: Record<Level, string[]> = {
  INITIAL: ['Publicar el código en GitHub con un README', 'Publicar la página en un servicio de alojamiento estático'],
  BASIC: ['Publicar en GitHub con README, capturas e instrucciones', 'Publicar una demo y probarla en un teléfono'],
  INTERMEDIATE: ['Crear variables de entorno y un .env.example sin secretos', 'Desplegar API, base de datos y frontend', 'Comprobar la demo con un usuario nuevo'],
  ADVANCED: ['Crear Dockerfile y docker-compose', 'Configurar integración continua con pruebas en cada cambio', 'Desplegar con HTTPS, logs y comprobación de salud', 'Probar la restauración de una copia de seguridad'],
};
const CRITERIA: Record<Level, string[]> = {
  INITIAL: ['Cumple todos los requisitos', 'Se puede usar con teclado y en un teléfono', 'El código tiene nombres claros y sin repeticiones'],
  BASIC: ['Cumple todos los requisitos', 'Los datos sobreviven al recargar', 'Los errores del usuario se explican con claridad', 'El README permite usarlo a otra persona'],
  INTERMEDIATE: ['Cumple todos los requisitos', 'El servidor valida todo lo que recibe', 'Las contraseñas y secretos están protegidos', 'Hay pruebas de las reglas principales', 'Los commits cuentan el avance'],
  ADVANCED: ['Cumple todos los requisitos', 'Los permisos se comprueban en el servidor', 'Hay pruebas unitarias, de integración y de extremo a extremo', 'Está desplegado y se puede recuperar ante un fallo', 'Las decisiones están documentadas'],
};

const make = (level: Level, ps: P[]): ProjectDef[] => ps.map((p) => ({
  slug: slugify(p.title), title: p.title, level, summary: p.goal,
  content: {
    goal: p.goal, requirements: list(p.req), skills: list(p.skills),
    phases: [
      { name: 'Requisitos', tasks: ['Escribir con tus palabras quién lo usará y para qué', `Convertir cada requisito en un caso comprobable: ${list(p.req)[0]!.toLowerCase()}`] },
      { name: 'Planificación', tasks: ['Dividir el trabajo en tareas de menos de dos horas', 'Crear el repositorio y registrar las tareas como issues'] },
      { name: 'Diseño', tasks: list(p.design) },
      { name: 'Arquitectura', tasks: [`Definir los datos: ${p.data}`, ...ARCH[level]] },
      { name: 'Desarrollo', tasks: list(p.dev) },
      { name: 'Pruebas', tasks: [...list(p.tests), 'Pedir a otra persona que lo use sin ayuda y anotar dónde se detiene'] },
      { name: 'Despliegue', tasks: DEPLOY[level] },
    ],
    criteria: CRITERIA[level],
  },
}));
const p = (title: string, goal: string, skills: string, req: string, data: string, design: string, dev: string, tests: string): P => ({ title, goal, skills, req, data, design, dev, tests });

export const projects: ProjectDef[] = [
  ...make('INITIAL', [
    p('Calculadora', 'Una calculadora que funciona con ratón y teclado.', 'HTML|CSS Grid|Eventos|Funciones', 'Suma, resta, multiplica y divide|Impide dividir entre cero con un mensaje|Permite borrar y corregir|Responde al teclado', 'primer número, operador y segundo número', 'Dibujar la botonera en papel|Elegir tamaños cómodos para el dedo', 'Maquetar la botonera con Grid|Escribir calcular(a, op, b)|Conectar los botones|Conectar el teclado', 'Probar decimales, división entre cero y operaciones encadenadas'),
    p('Conversor de unidades', 'Convierte longitudes, pesos y temperaturas.', 'Formularios|Objetos|Funciones', 'Convierte al menos 3 tipos de unidades|Actualiza el resultado al escribir|Avisa si la entrada no es un número', 'tabla de factores respecto a una unidad base', 'Dibujar el formulario|Decidir cuántos decimales se muestran', 'Crear la tabla de factores|Escribir convertir(valor, de, a)|Tratar la temperatura aparte|Conectar el formulario', 'Comprobar conversiones conocidas|Convertir ida y vuelta da el valor inicial'),
    p('Lista de tareas', 'Anota, completa y borra tareas que se conservan.', 'DOM|LocalStorage|Métodos de arrays', 'Agregar, completar y borrar|Filtrar por pendientes o hechas|Conserva las tareas al recargar', 'arreglo de tareas con id, texto y hecha', 'Diseñar el estado vacío|Diseñar una tarea hecha sin depender solo del color', 'Escribir las funciones de estado sin mutar|Dibujar la lista desde el estado|Guardar y cargar|Agregar filtros', 'Probar textos vacíos, muy largos y con símbolos HTML'),
    p('Agenda personal', 'Guarda contactos y los encuentra al instante.', 'Formularios|Validaciones|Búsqueda', 'Crear, editar y borrar contactos|Buscar por nombre o teléfono|Valida correo y teléfono', 'contactos con id, nombre, teléfono y correo', 'Dibujar lista y formulario|Diseñar los mensajes de error', 'Crear el formulario accesible|Validar cada campo|Implementar búsqueda|Permitir editar', 'Probar duplicados y búsquedas sin resultados'),
    p('Página personal', 'Tu carta de presentación en la web.', 'HTML semántico|CSS|Accesibilidad|SEO', 'Presentación, proyectos y contacto|Se adapta a teléfono y escritorio|Se puede recorrer con teclado', 'lista de proyectos con título, descripción y enlace', 'Definir tipografía y paleta|Dibujar la versión móvil primero', 'Escribir el HTML semántico|Aplicar estilos con variables|Hacerla adaptable|Agregar título y descripción', 'Revisar contraste y navegación con teclado'),
    p('Formulario de registro', 'Un formulario que ayuda a completarlo bien.', 'Formularios|Validaciones|Accesibilidad', 'Nombre, correo, contraseña y confirmación|Errores junto a cada campo|Indica la fuerza de la contraseña', 'valores y errores por campo', 'Escribir cada mensaje de error|Decidir cuándo aparece cada error', 'Crear campos con label|Escribir validar(datos)|Mostrar errores con aria-describedby|Llevar el foco al primer error', 'Probar cada regla por separado|Probar con lector de pantalla'),
  ]),
  ...make('BASIC', [
    p('Blog', 'Un blog con artículos, etiquetas y búsqueda.', 'React|React Router|Formularios', 'Lista, detalle y creación de artículos|Filtro por etiquetas|Direcciones propias por artículo', 'artículos con slug, título, cuerpo, etiquetas y fecha', 'Diseñar la lectura en móvil|Diseñar el estado sin artículos', 'Crear rutas|Lista con filtros|Detalle por slug|Editor con vista previa', 'Probar un slug inexistente|Probar etiquetas combinadas'),
    p('Sistema de inventario', 'Controla existencias y movimientos.', 'Estado|Validaciones|Tablas', 'Productos con existencias|Entradas y salidas con motivo|Impide existencias negativas|Aviso de existencias bajas', 'productos y movimientos', 'Diseñar tabla y formulario de movimiento|Diseñar el aviso de existencias bajas', 'CRUD de productos|Registrar movimientos|Calcular existencias desde los movimientos|Exportar a CSV', 'Probar una salida mayor que las existencias'),
    p('Aplicación de notas', 'Notas con búsqueda y guardado automático.', 'Debounce|LocalStorage|Componentes', 'Crear, editar y archivar|Guardado automático|Búsqueda en título y cuerpo', 'notas con id, título, cuerpo, fecha y archivada', 'Diseñar lista y editor|Diseñar el indicador de guardado', 'Lista y editor|Guardado con debounce|Búsqueda|Archivar y restaurar', 'Probar recarga durante la escritura'),
    p('Panel de administración', 'Un panel con datos, filtros y gráficos.', 'CSS Grid|Tablas|Componentes', 'Indicadores calculados desde datos|Tabla con orden y paginación|Adaptable a móvil', 'registros con fecha, categoría y monto', 'Priorizar qué número importa más|Diseñar la tabla en móvil', 'Estructura con barra lateral|Indicadores calculados|Tabla ordenable|Gráfico accesible', 'Probar sin datos y con mil filas'),
    p('Buscador de productos', 'Encuentra productos combinando filtros.', 'Consumo de APIs|URL|Rendimiento', 'Búsqueda por texto|Filtros por precio y categoría|Los filtros viven en la URL|Estados de carga y error', 'productos y parámetros de búsqueda', 'Diseñar filtros en móvil|Diseñar el estado sin resultados', 'Consumir la API|Sincronizar filtros y URL|Debounce y cancelación|Paginación', 'Probar errores de red y respuestas lentas'),
  ]),
  ...make('INTERMEDIATE', [
    p('Sistema de empleados', 'Gestiona personas, áreas y cargos.', 'React|Express|PostgreSQL|Prisma', 'CRUD de empleados|Áreas y jefaturas|Búsqueda y paginación en el servidor', 'empleados, áreas y relación con su jefe', 'Diseñar ficha y listado|Diseñar la confirmación de baja', 'Modelo y migraciones|API con validación|Pantallas|Importación desde CSV', 'Probar la API con datos inválidos|Probar paginación'),
    p('Sistema de autenticación', 'Registro, acceso y roles seguros.', 'Sesiones|Hashing|Autorización', 'Registro y acceso|Sesiones revocables|Roles|Límite de intentos', 'usuarios, sesiones y roles', 'Diseñar mensajes que no revelen si un correo existe|Diseñar el cierre de sesiones', 'Hash de contraseñas|Sesiones en cookie HttpOnly|Middleware de permisos|Cambio de contraseña', 'Probar accesos sin sesión y con rol insuficiente'),
    p('Sistema de ventas', 'Registra ventas y actualiza existencias.', 'Transacciones|SQL|React', 'Venta con varios productos|Descuenta existencias de forma atómica|Reporte por día', 'productos, ventas y detalle de venta', 'Diseñar la pantalla de venta para teclado|Diseñar el comprobante', 'Modelo relacional|Transacción de venta|Pantalla de venta|Reporte agrupado', 'Probar dos ventas simultáneas del último producto'),
    p('Sistema de facturación', 'Emite facturas con impuestos y numeración.', 'Transacciones|Dinero en enteros|PDF', 'Numeración sin huecos|Impuestos por línea|Estados de factura|Descarga imprimible', 'clientes, facturas y líneas en centavos', 'Diseñar el documento imprimible|Diseñar estados visibles', 'Cálculo en centavos|Numeración en transacción|Estados|Vista imprimible', 'Probar redondeos y anulaciones'),
    p('Tienda online', 'Catálogo, carrito y pedidos.', 'React|API|Carrito|Roles', 'Catálogo con filtros|Carrito persistente|Pedido con precio calculado en el servidor|Panel de pedidos', 'productos, carritos, pedidos y líneas', 'Diseñar el recorrido de compra|Diseñar errores de existencias', 'Catálogo|Carrito|Pedido en el servidor|Panel', 'Probar un precio alterado desde el navegador'),
    p('Dashboard empresarial', 'Indicadores con datos reales.', 'SQL agregado|Gráficos|Caché', 'Indicadores por periodo|Comparación con periodo anterior|Filtros compartibles por URL', 'hechos con fecha, área y valor', 'Elegir 5 preguntas que responde|Diseñar gráficos legibles sin color', 'Consultas agregadas|API por periodo|Gráficos|Exportación', 'Probar periodos vacíos y zonas horarias'),
    p('Sistema de gestión de clientes', 'Historial y seguimiento de clientes.', 'CRUD|Búsqueda|Relaciones', 'Clientes y contactos|Historial de interacciones|Recordatorios', 'clientes, interacciones y recordatorios', 'Diseñar la ficha como línea de tiempo|Diseñar recordatorios vencidos', 'Modelo|API|Ficha con historial|Recordatorios', 'Probar permisos entre usuarios'),
  ]),
  ...make('ADVANCED', [
    p('ERP empresarial', 'Integra inventario, compras, ventas y finanzas.', 'Arquitectura modular|Transacciones|Auditoría', 'Módulos independientes|Asientos contables equilibrados|Auditoría de cambios', 'productos, documentos, asientos y auditoría', 'Mapear procesos de negocio|Diseñar navegación por módulos', 'Módulo de inventario|Compras y ventas|Asientos contables|Auditoría|Reportes', 'Probar que débitos y créditos siempre cuadran'),
    p('CRM', 'Embudo comercial con equipos.', 'Estados|Tiempo real|Permisos', 'Embudo configurable|Asignación por equipo|Métricas de conversión', 'oportunidades, etapas, equipos y actividades', 'Diseñar el tablero también con teclado|Diseñar métricas', 'Embudo|Actividades|Equipos y permisos|Métricas|Notificaciones', 'Probar movimientos simultáneos'),
    p('Sistema administrativo multiusuario', 'Varias organizaciones con datos aislados.', 'Multi-tenant|Autorización|Auditoría', 'Organizaciones aisladas|Invitaciones|Roles por organización', 'organizaciones, miembros e invitaciones', 'Diseñar el cambio de organización|Diseñar invitaciones', 'Aislamiento en cada consulta|Invitaciones|Roles|Auditoría', 'Probar que una organización nunca ve datos de otra'),
    p('Plataforma SaaS', 'Un servicio por suscripción.', 'Multi-tenant|Planes|Límites de uso', 'Planes con límites|Prueba gratuita|Panel de uso', 'cuentas, planes, suscripciones y consumo', 'Diseñar el límite alcanzado|Diseñar alta en menos de 2 minutos', 'Planes y límites|Medición de uso|Suscripción en modo de prueba|Panel', 'Probar cambios de plan y límites'),
    p('Aplicación con roles y permisos', 'Permisos configurables y comprobables.', 'RBAC|Middleware|Pruebas', 'Roles editables|Permisos por acción|Registro de accesos denegados', 'roles, permisos y asignaciones', 'Diseñar la matriz de permisos|Diseñar el acceso denegado', 'Modelo RBAC|Middleware|Editor de roles|Registro', 'Probar cada ruta con cada rol'),
    p('Aplicación con pagos', 'Cobros en modo de prueba con un proveedor.', 'Webhooks|Idempotencia|Seguridad', 'Pago en entorno de prueba|Confirmación por webhook|Reembolsos', 'pedidos, intentos de pago y eventos recibidos', 'Diseñar pendiente, pagado y fallido|Diseñar el reintento', 'Sesión de pago|Webhook verificado|Idempotencia|Reembolsos', 'Probar webhooks repetidos y desordenados'),
    p('Plataforma con inteligencia artificial', 'Un asistente que responde con tus documentos.', 'API de Claude|RAG|Streaming', 'Carga de documentos|Respuestas con fuentes|Límites de uso|La clave nunca llega al navegador', 'documentos, fragmentos, conversaciones y consumo', 'Diseñar respuestas con fuentes|Diseñar «no lo sé»', 'Trocear e indexar|Búsqueda|Respuesta en streaming|Límites|Evaluaciones', 'Probar preguntas sin respuesta e instrucciones ocultas en documentos'),
    p('Sistema Full-Stack desplegado en la nube', 'Un producto completo operando en producción.', 'Full-Stack|Docker|CI/CD|Observabilidad', 'Producto con usuarios reales|Despliegue automático|Monitoreo y alertas|Copias de seguridad', 'según tu producto, con migraciones versionadas', 'Investigar con 3 usuarios|Prototipar y probar', 'Producto mínimo|CI/CD|Observabilidad|Copias|Mejora a partir de datos', 'Pruebas de extremo a extremo|Prueba de carga|Simulacro de caída'),
  ]),
];
