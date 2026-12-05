import { slugify, type CourseDef, type ModuleDef } from './types.ts';
const m = (title: string, summary: string, topics: string): ModuleDef => ({ slug: slugify(title), title, summary, topics: topics.split('|').map((t) => t.trim()) });
const c = (order: number, title: string, summary: string, modules: ModuleDef[]): CourseDef => ({ slug: slugify(title), order, title, summary, modules });

export const courses: CourseDef[] = [
  c(0, 'Introducción al mundo de la programación', 'Qué ocurre dentro de una computadora y cómo se construye el software.', [
    m('La computadora y los programas', 'Hardware, software y qué significa programar.', 'Informática|Hardware|Software|Sistema operativo|Programar|Programador y desarrollador'),
    m('Cómo funciona Internet', 'El viaje de una página desde un servidor hasta tu pantalla.', 'Internet|Navegador|Cliente|Servidor|Dirección IP|Dominio|Alojamiento web'),
    m('Cómo se construye una aplicación', 'Las partes de una aplicación y el trabajo profesional.', 'Frontend|Backend|Full-Stack|Base de datos|API|Proceso de desarrollo'),
  ]),
  c(1, 'Preparación del entorno profesional', 'Las herramientas diarias de un desarrollador.', [
    m('Terminal y archivos', 'Carpetas, rutas y comandos.', 'Windows y Linux|Terminal|PowerShell|Git Bash|Carpetas|Extensiones'),
    m('Editor y Node.js', 'VS Code, Node.js y npm.', 'VS Code|Extensiones|Node.js|npm|Dependencias|Variables de entorno|Herramientas del navegador'),
    m('Primer repositorio', 'Git y GitHub desde el inicio.', 'Git|GitHub|Primer proyecto'),
  ]),
  c(2, 'Lógica de programación y pensamiento computacional', 'La base de todo: aprender a resolver problemas.', [
    m('Pensar en algoritmos', 'Descomponer problemas, pseudocódigo y diagramas de flujo.', 'Pensamiento lógico|Descomposición|Patrones|Abstracción|Algoritmos|Pseudocódigo|Diagramas de flujo'),
    m('Variables y operadores', 'Guardar datos y calcular con ellos.', 'Variables|Constantes|Tipos de datos|Operadores aritméticos|Módulo'),
    m('Condicionales', 'Tomar decisiones.', 'Comparación|Operadores lógicos|if y else|switch'),
    m('Ciclos', 'Repetir con control.', 'while|for|do while|Contadores|Acumuladores'),
    m('Funciones', 'Dar nombre a un procedimiento y reutilizarlo.', 'Parámetros|Argumentos|Retorno|Ámbito'),
    m('Arreglos y objetos', 'Organizar muchos datos.', 'Arreglos|Matrices|Objetos'),
    m('Errores y recursividad', 'Depurar, manejar errores y pensar recursivamente.', 'Manejo de errores|Depuración|Recursividad'),
  ]),
  c(3, 'HTML5', 'La estructura de toda página web.', [m('Documentos y texto', 'Etiquetas y estructura.', 'Qué es HTML|Estructura|Etiquetas|Atributos|Encabezados|Enlaces|Imágenes|Listas'), m('Tablas y formularios', 'Datos de entrada y salida.', 'Tablas|Formularios|Inputs|Botones|Selectores'), m('HTML profesional', 'Semántica y accesibilidad.', 'Elementos semánticos|Accesibilidad|SEO básico|Multimedia')]),
  c(4, 'CSS3 y diseño profesional', 'Dar forma, color y adaptación.', [m('Fundamentos de CSS', 'Selectores y modelo de caja.', 'Selectores|Colores|Tipografía|Unidades|Box Model'), m('Maquetación', 'Flexbox y Grid.', 'Display|Position|Flexbox|CSS Grid|Responsive|Media Queries'), m('Sistemas de diseño', 'Animación y arquitectura.', 'Animaciones|Transiciones|Pseudoclases|Variables CSS|Arquitectura|Accesibilidad visual')]),
  c(5, 'JavaScript desde cero hasta avanzado', 'El lenguaje de la web, en profundidad.', [m('El lenguaje', 'Sintaxis y datos.', 'Historia|let, const y var|Strings|Numbers|Null y undefined|Arrow Functions|Template Literals'), m('Datos y colecciones', 'Arrays y objetos modernos.', 'Métodos de arrays|Destructuring|Spread y Rest|JSON|Expresiones regulares'), m('Cómo piensa JavaScript', 'Lo que ocurre por dentro.', 'Scope|Closures|Hoisting|This|Prototypes|Clases|POO|Programación funcional'), m('El navegador', 'Páginas interactivas.', 'DOM|Eventos|Formularios|Validaciones|LocalStorage|SessionStorage'), m('Asincronía y módulos', 'Código que espera.', 'Promesas|Async/Await|Fetch API|Event Loop|Try/Catch|Módulos|Optimización')]),
  c(6, 'TypeScript', 'JavaScript con comprobación de tipos.', [m('Tipos esenciales', 'Tipar datos y funciones.', 'Tipos primitivos|Funciones tipadas|Interfaces|Types|Enums|Union Types|Narrowing'), m('Tipos avanzados', 'Generics y utilidades.', 'Generics|Clases|Utility Types|Configuración|Integración con React y Node.js')]),
  c(7, 'Frontend moderno con React', 'Interfaces por componentes.', [m('Componentes y estado', 'Los fundamentos de React.', 'JSX|Props|State|Eventos|Listas'), m('Hooks y formularios', 'Lógica reutilizable.', 'useState|useEffect|useRef|useMemo|useCallback|useContext|Custom Hooks|React Hook Form|Zod'), m('Aplicaciones React', 'Arquitectura real.', 'React Router|Consumo de APIs|Redux Toolkit|Zustand|Tailwind CSS|shadcn/ui|Material UI|Framer Motion|Testing')]),
  c(8, 'Backend y desarrollo de servidores', 'Lo que ocurre detrás.', [m('Servidores con Node.js', 'HTTP y Express.', 'Cliente-servidor|Node.js|Express.js|Rutas|Middleware|Métodos HTTP|Códigos de estado'), m('Autenticación', 'Identidad y permisos.', 'JWT|Cookies|Sesiones|Roles|Validación'), m('Arquitectura', 'Código que perdura.', 'MVC|Capas|SOLID|Clean Architecture|NestJS|Logging')]),
  c(9, 'Bases de datos', 'Guardar y consultar información.', [m('SQL con PostgreSQL', 'De SELECT a transacciones.', 'Tablas|SELECT|INSERT|UPDATE|DELETE|JOIN|GROUP BY|Subconsultas'), m('Diseño y rendimiento', 'Modelar bien.', 'Relaciones|Normalización|Índices|Vistas|Transacciones|Seguridad'), m('MySQL, MongoDB y ORM', 'Otras formas de persistir.', 'MySQL|MongoDB|Agregaciones|Prisma|Drizzle|Migrations')]),
  c(10, 'APIs e integración de sistemas', 'Conectar programas entre sí.', [m('Diseño de APIs', 'REST bien hecho.', 'REST|JSON|HTTPS|CRUD|Paginación|Filtros|OpenAPI'), m('Integraciones', 'Servicios externos.', 'API Keys|JWT|CORS|Webhooks|Postman|Insomnia')]),
  c(11, 'Git, GitHub y trabajo profesional', 'Colaborar en equipo.', [m('Control de versiones', 'Git a fondo.', 'init, add y commit|branch y merge|push y pull|Conflictos'), m('Trabajo en equipo', 'Flujos reales.', 'Pull Requests|Issues|README|Git Flow|Revisión de código')]),
  c(12, 'Testing y calidad del software', 'Confiar en lo que entregas.', [m('Pruebas automatizadas', 'Unitarias e integración.', 'Unit Testing|Integration Testing|Vitest|Jest|React Testing Library|Cobertura'), m('Calidad', 'De extremo a extremo.', 'Playwright|Cypress|Debugging|ESLint|Prettier')]),
  c(13, 'DevOps, infraestructura y despliegue', 'Llevar el software a producción.', [m('Linux y servidores', 'La base.', 'Linux|DNS|HTTPS|Nginx'), m('Contenedores y CI/CD', 'Entregas repetibles.', 'Docker|Docker Compose|GitHub Actions'), m('Nube', 'Operar sistemas.', 'AWS|Azure|Google Cloud|Vercel|Netlify|Render|Monitoreo|Backups')]),
  c(14, 'Seguridad informática aplicada al desarrollo', 'Proteger lo que construyes, en entornos propios.', [m('Ataques y defensas', 'OWASP Top 10.', 'SQL Injection|XSS|CSRF|Control de acceso|CORS'), m('Datos y secretos', 'Buenas prácticas.', 'Hashing|Secretos|HTTPS|Seguridad de APIs|Dependencias')]),
  c(15, 'Tecnologías complementarias y especialización', 'Elegir tu camino.', [m('Otros lenguajes y frameworks', 'Panorama.', 'Python|Java|C#|PHP|Go|Next.js|Vue.js|Angular|Laravel|Django|Spring Boot|Flutter'), m('Herramientas modernas', 'Ecosistema.', 'Bun|pnpm|Redis|Kafka|GraphQL|WebSockets|Supabase|Firebase'), m('IA aplicada al desarrollo', 'Construir con modelos.', 'Fundamentos de IA|Claude|APIs de IA|Prompt Engineering|RAG|Embeddings|Agentes|MCP')]),
  c(16, 'Python', 'Un segundo lenguaje, el de los datos, la automatización y la ciencia.', [
    m('Fundamentos de Python', 'Sintaxis, decisiones, ciclos y funciones.', 'Sintaxis e indentación|Variables y tipos|Condicionales|Ciclos for y while|Funciones|f-strings'),
    m('Colecciones en Python', 'Listas, diccionarios, conjuntos y comprensiones.', 'Listas|Tuplas|Diccionarios|Conjuntos|Comprensiones|Cadenas'),
    m('Python profesional', 'Clases, excepciones, módulos y pruebas.', 'Clases|Excepciones|Generadores|Módulos y paquetes|Entornos virtuales|pytest|Tipado'),
    m('Python en el mundo real', 'Archivos, datos, automatización y APIs.', 'Archivos|CSV y JSON|Automatización|FastAPI|pandas|Scripts'),
  ]),
  c(17, 'Estructuras de datos y algoritmos', 'Resolver problemas difíciles de forma eficiente.', [
    m('Complejidad algorítmica', 'Medir cuánto cuesta un algoritmo.', 'Notación Big O|Tiempo y memoria|Mejor, peor y caso promedio|Compromisos'),
    m('Estructuras de datos', 'Elegir dónde guardar para encontrar rápido.', 'Pilas|Colas|Listas enlazadas|Tablas hash|Árboles|Montículos|Grafos'),
    m('Técnicas algorítmicas', 'Las ideas que resuelven casi todo.', 'Búsqueda binaria|Ordenamiento|Recursión|Divide y vencerás|Programación dinámica|Algoritmos voraces|BFS y DFS'),
  ]),
  c(18, 'Ciencias de la computación', 'Lo que ocurre debajo de tu código.', [
    m('La máquina por dentro', 'Bits, memoria, procesador y compiladores.', 'Binario y hexadecimal|Representación de datos|Memoria|CPU|Compiladores e intérpretes'),
    m('Sistemas operativos y concurrencia', 'Procesos, hilos y tareas a la vez.', 'Procesos|Hilos|Planificación|Condiciones de carrera|Bloqueos e interbloqueos'),
    m('Redes a fondo', 'Del cable a HTTP/3.', 'Modelo TCP/IP|Direcciones y subredes|TCP y UDP|TLS|HTTP/2 y HTTP/3|Latencia'),
  ]),
  c(19, 'Ingeniería de software', 'Diseñar sistemas que crecen y equipos que entregan.', [
    m('Requisitos y diseño', 'Entender qué construir antes de construirlo.', 'Requisitos|Historias de usuario|Criterios de aceptación|UML|Modelado del dominio|Decisiones de arquitectura'),
    m('Patrones de diseño', 'Soluciones probadas a problemas repetidos.', 'Creacionales|Estructurales|De comportamiento|Código limpio|Refactorización'),
    m('Diseño de sistemas', 'Arquitecturas para millones de usuarios.', 'Escalabilidad|Caché|Balanceo de carga|Colas|Particionado|Teorema CAP|Microservicios'),
    m('Proceso y equipo', 'Cómo trabajan los equipos profesionales.', 'Agile|Scrum|Kanban|Estimación|Versionado|Documentación|Liderazgo técnico'),
  ]),
  c(20, 'Software de misión crítica', 'Ingeniería con la disciplina de la industria aeroespacial.', [
    m('Código confiable', 'Reglas para software que no puede fallar.', 'Las reglas del Poder de 10|Programación defensiva|Aserciones|Límites fijos|Redundancia'),
    m('Verificación y validación', 'Demostrar que el software hace lo correcto.', 'Pruebas basadas en propiedades|Casos límite|Cobertura MC/DC|Análisis estático|Métodos formales|Revisión de código'),
    m('Fiabilidad en producción', 'Operar sistemas que no se caen.', 'SRE|SLO y presupuesto de errores|Observabilidad|Tolerancia a fallos|Incidentes|Postmortems'),
  ]),
  c(21, 'Matemáticas para la computación', 'La base matemática de los algoritmos, la seguridad y la IA.', [
    m('Lógica y conjuntos', 'Razonar con precisión y demostrar.', 'Lógica proposicional|Tablas de verdad|Conjuntos|Cuantificadores|Demostraciones|Inducción'),
    m('Matemática discreta', 'Contar, dividir y repetir.', 'Combinatoria|Divisibilidad|Aritmética modular|Números primos|Recurrencias'),
    m('Probabilidad y estadística', 'Decidir con incertidumbre.', 'Probabilidad|Probabilidad condicional|Teorema de Bayes|Media y varianza|Distribuciones|Muestreo'),
    m('Álgebra lineal para IA', 'Vectores y matrices, el idioma de los modelos.', 'Vectores|Producto punto|Similitud coseno|Matrices|Multiplicación de matrices|Transformaciones'),
  ]),
  c(22, 'Lenguaje C y sistemas', 'Programar cerca del hardware, como el software de vuelo.', [
    m('Fundamentos de C', 'Compilar, tipos con tamaño y cadenas.', 'Compilación|Tipos y tamaños|Funciones|Arreglos|Cadenas terminadas en nulo|Desbordamientos'),
    m('Punteros y memoria', 'Direcciones, pila, montón y errores de memoria.', 'Punteros|Aritmética de punteros|malloc y free|Fugas de memoria|Sanitizers y Valgrind'),
    m('C para sistemas embebidos', 'Bits, registros y tiempo real.', 'Operaciones con bits|Registros de hardware|Búferes circulares|Memoria estática|Tiempo real|MISRA C'),
  ]),
];

const T = (category: string, tier: 'FUNDAMENTAL' | 'COMPLEMENTARY' | 'SPECIALIZATION', items: Record<string, string>) => Object.entries(items).map(([name, description]) => ({ slug: slugify(name.replace('#', ' sharp').replaceAll('+', ' plus').replace('.', ' ')), name, category, tier, description }));
export const technologies = [
  ...T('Base web', 'FUNDAMENTAL', { HTML5: 'Estructura de las páginas.', CSS3: 'Apariencia y adaptación.', JavaScript: 'Lenguaje de la web.', TypeScript: 'JavaScript con tipos.', React: 'Interfaces por componentes.', 'Node.js': 'JavaScript en el servidor.', PostgreSQL: 'Base de datos relacional.', Git: 'Control de versiones.', Docker: 'Empaquetar aplicaciones.' }),
  ...T('Lenguajes', 'SPECIALIZATION', { Python: 'Datos, automatización e IA.', Java: 'Sistemas empresariales y Android.', 'C#': 'Plataforma .NET y videojuegos.', PHP: 'Sitios y gestores de contenido.', Go: 'Servicios en la nube.', C: 'Sistemas y dispositivos.', 'C++': 'Alto rendimiento.', Kotlin: 'Android moderno.', Swift: 'Aplicaciones de Apple.', Dart: 'Lenguaje de Flutter.' }),
  ...T('Frameworks', 'COMPLEMENTARY', { 'Next.js': 'React con renderizado en servidor.', 'Vue.js': 'Alternativa progresiva a React.', Angular: 'Framework completo de frontend.', Svelte: 'Componentes compilados.', NestJS: 'Backend estructurado en Node.js.' }),
  ...T('Frameworks', 'SPECIALIZATION', { Laravel: 'Backend en PHP.', Django: 'Backend completo en Python.', FastAPI: 'APIs rápidas en Python.', 'Spring Boot': 'Backend en Java.', 'NET': 'Plataforma .NET de Microsoft.', Flutter: 'Móvil multiplataforma.', 'React Native': 'Móvil con React.', pytest: 'Pruebas en Python.', pandas: 'Análisis de datos en Python.' }),
  ...T('Herramientas', 'COMPLEMENTARY', { Bun: 'Entorno de ejecución rápido.', pnpm: 'Gestor de paquetes eficiente.', Turborepo: 'Monorepositorios.', Storybook: 'Catálogo de componentes.', Figma: 'Diseño de interfaces.', Redis: 'Datos en memoria.', GraphQL: 'Consultas flexibles a APIs.', WebSockets: 'Comunicación en tiempo real.', Supabase: 'Backend sobre PostgreSQL.', Firebase: 'Backend de Google.', Appwrite: 'Backend de código abierto.' }),
  ...T('Herramientas', 'SPECIALIZATION', { RabbitMQ: 'Colas de mensajes.', Kafka: 'Flujos masivos de eventos.', Elasticsearch: 'Búsqueda a gran escala.' }),
  ...T('Inteligencia artificial', 'COMPLEMENTARY', { Claude: 'Modelos de lenguaje de Anthropic.', OpenAI: 'Modelos de lenguaje de OpenAI.', 'Prompt Engineering': 'Diseñar buenas instrucciones.' }),
  ...T('Inteligencia artificial', 'SPECIALIZATION', { RAG: 'Responder con documentos propios.', Embeddings: 'Significado como números.', 'Bases vectoriales': 'Buscar por similitud.', 'Agentes de IA': 'Modelos que usan herramientas.', MCP: 'Protocolo para conectar herramientas a modelos.' }),
];
