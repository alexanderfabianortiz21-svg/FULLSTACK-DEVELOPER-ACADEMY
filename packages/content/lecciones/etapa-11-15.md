=== control-de-versiones
# Git a fondo | 40 | git-historial-de-commits,git-ancestro-comun
@objetivos
- Trabajar con ramas
- Resolver conflictos
@explica
Ya conoces `init`, `add` y `commit`. Una **rama** (*branch*) es un puntero a un commit: permite avanzar en paralelo. `git merge` une ramas. `git clone` copia un repositorio; `git pull` trae y une; `git push` envía.

Un **conflicto** aparece si dos ramas cambian las mismas líneas: eliges el resultado, quitas las marcas y haces commit.
@sirve
Para probar sin romper lo estable.
@porque
Varias personas cambian a la vez.
@como
Cada commit apunta a su padre. Merge busca el ancestro común y combina los cambios de cada lado.
@diario
Dos personas editan copias de un documento y luego acuerdan el texto final.
@codigo bash
git switch -c carrito ## Crea una rama y cambia a ella.
git commit -am "feat: total del carrito" ## Guarda cambios de archivos ya registrados.
git switch main ## Vuelve a main.
git pull ## Trae lo nuevo.
git merge carrito ## Une la rama.
@guiado
Provoca un conflicto en un repositorio de práctica.
- Cambia la misma línea en dos ramas.
- Haz merge.
- Lee las marcas <<<<<<< y >>>>>>>.
- Elige, prueba y haz commit.
@solo
Recupera un archivo borrado con git restore.
@proyecto
Simula un equipo con tres ramas y su integración.
@errores
- push --force en ramas compartidas :: Puedes borrar trabajo ajeno.
- Ramas muy largas :: Integra a menudo.
@terminos
- branch :: rama :: Línea de trabajo.
- merge :: fusión :: Unir ramas.
- conflict :: conflicto :: Cambios incompatibles.
@resumen
- Una rama por tarea.
- Un conflicto se decide y se prueba.
@recursos
- Pro Git: Ramas :: https://git-scm.com/book/es/v2/Ramificaciones-en-Git-%C2%BFQu%C3%A9-es-una-rama%3F
@quiz
? ¿Qué es una rama?
* Un puntero a un commit
- Una copia del disco
- Un servidor
~ Por eso es barata.
? ¿Qué hace git pull?
* Trae y une cambios remotos
- Envía
- Borra
~ fetch más merge.
@examen
? ¿Cuándo hay conflicto?
* Al cambiar las mismas líneas
- Siempre
- Al hacer clone
~ Git no puede decidir.
? ¿Qué comando copia un repositorio?
* git clone
- git init
- git add
~ Incluye la historia.
? ¿Comando para crear y cambiar a una rama?
* git switch -c
- git push -c
- git log -c
~ c de create.
? Tras resolver un conflicto…
* Pruebas y haces commit
- Borras la rama
- Reinicias
~ Confirma el resultado.

=== trabajo-en-equipo
# Pull Requests y revisión | 35 | git-mensaje-convencional
@objetivos
- Colaborar con PR e issues
- Revisar código con respeto
@explica
Un **issue** describe un problema o tarea. Un **Pull Request** propone unir una rama y permite **revisión de código** y pruebas automáticas.

El **README** explica qué es, cómo se ejecuta y cómo contribuir. **Git Flow** usa ramas main, develop, feature, release y hotfix; muchos equipos prefieren **trunk-based**: ramas cortas hacia main.
@sirve
Para entregar con calidad y compartir conocimiento.
@porque
Dos pares de ojos ven más.
@como
El PR compara ramas, ejecuta CI y registra comentarios hasta aprobarse.
@diario
Un borrador que otra persona lee antes de publicar.
@codigo text
feat: agregar filtro por precio ## Título que dice el resultado.
Por qué: los clientes no encuentran ofertas. ## Motivo.
Cómo probar: abrir /productos?max=50 ## Pasos verificables.
Cierra #12 ## Enlaza el issue.
@guiado
Haz un PR en tu repositorio.
- Crea un issue.
- Rama, commit y push.
- Abre el PR con la plantilla.
- Revísalo con ojos nuevos.
@solo
Escribe tres comentarios de revisión: uno bloqueante, una pregunta y un elogio.
@proyecto
Simula un sprint con issues, PR y versión etiquetada.
@errores
- PR enorme :: Divide en cambios pequeños.
- Criticar a la persona :: Comenta el código y propone.
@terminos
- pull request :: solicitud de cambios :: Propuesta de unir.
- code review :: revisión de código :: Lectura por otra persona.
- issue :: tarea o problema :: Registro de trabajo.
@resumen
- PR pequeños y explicados.
- Revisar es enseñar y aprender.
@recursos
- GitHub: Pull requests :: https://docs.github.com/es/pull-requests
@quiz
? ¿Qué mejora un PR?
* Que sea pequeño y explicado
- Que sea enorme
- Que no tenga descripción
~ Se revisa mejor.
? ¿Qué explica el README?
* Qué es y cómo se ejecuta
- Contraseñas
- Solo el autor
~ Es la puerta de entrada.
@examen
? Un comentario de revisión debe hablar de…
* El código
- La persona
- El clima
~ Con una razón.
? Trunk-based usa…
* Ramas cortas hacia main
- Ramas eternas
- Ninguna rama
~ Integra a menudo.
? ¿Qué cierra «Cierra #12»?
* El issue 12
- La rama 12
- El archivo
~ Al unir el PR.
? ¿Qué debe pasar antes de unir?
* Pruebas y revisión
- Nada
- Borrar main
~ Protege la rama.

=== pruebas-automatizadas
# Pruebas unitarias y de integración | 45 | test-tu-propio-expect,test-funcion-espia
@objetivos
- Escribir pruebas útiles
- Elegir el tipo adecuado
@explica
Una **prueba** comprueba que el software hace lo esperado. **Manual**: una persona. **Automatizada**: código.

**Unitaria**: una función. **Integración**: varias partes juntas (API con base). **E2E**: el recorrido completo. **Vitest** y **Jest** ejecutan; **React Testing Library** prueba componentes. **Cobertura**: qué líneas se ejecutaron, no si están bien comprobadas.
@sirve
Para cambiar con confianza.
@porque
Revisar todo a mano en cada cambio no es posible.
@como
Preparar → actuar → comprobar. Si la aserción falla, lanza un error y la prueba se marca.
@diario
Alarma de humo: avisa antes del incendio.
@codigo js
import { expect, test } from "vitest"; ## Herramientas.
import { total } from "./carrito.js"; ## Lo que se prueba.
test("el carrito vacío cuesta 0", () => { ## Comportamiento esperado.
  expect(total([])).toBe(0); ## Aserción.
});
@guiado
Prueba una función tuya.
- npm i -D vitest
- Caso normal.
- Caso límite.
- Rompe el código y mira fallar.
@solo
Lista los casos límite de una función de descuento.
@proyecto
Cubre con pruebas las reglas de tu inventario.
@errores
- Probar la implementación :: Prueba lo observable.
- Pruebas que dependen del orden :: Cada una prepara lo suyo.
@terminos
- assertion :: aserción :: Comprobación.
- mock :: simulado :: Sustituto de una dependencia.
- coverage :: cobertura :: Líneas ejecutadas.
@resumen
- Nombra el comportamiento.
- Una prueba que nunca falla no prueba nada.
@recursos
- Vitest: Guía :: https://vitest.dev/guide/
@quiz
? ¿Qué prueba verifica una función aislada?
* Unitaria
- E2E
- Manual
~ Es la más rápida.
? ¿100 % de cobertura garantiza corrección?
* No
- Sí
- Solo en JS
~ Puede no comprobar nada.
@examen
? Orden habitual de una prueba:
* Preparar, actuar, comprobar
- Comprobar, borrar
- Actuar, desplegar
~ Arrange, act, assert.
? ¿Qué es un mock?
* Un sustituto controlado
- Un error
- Una rama
~ Aísla dependencias.
? ¿Qué probar primero?
* Reglas importantes y casos límite
- Colores
- Comentarios
~ Donde duele un fallo.
? API con base de datos real de prueba es…
* Integración
- Unitaria
- Lint
~ Varias partes juntas.

=== calidad
# E2E, depuración y calidad | 40 | test-error-de-borde
@objetivos
- Automatizar recorridos
- Mantener calidad constante
@explica
**Playwright** y **Cypress** controlan un navegador real y recorren la aplicación como una persona. Pocas pruebas E2E, para lo esencial.

**Debugging**: puntos de interrupción en F12 o VS Code, avanzar paso a paso, observar variables. **ESLint** detecta problemas; **Prettier** da formato. Ambos se ejecutan en CI.
@sirve
Para detectar lo que las unitarias no ven.
@porque
Las piezas pueden funcionar solas y fallar juntas.
@como
Playwright espera automáticamente a que los elementos estén listos antes de actuar.
@diario
Una prueba de manejo antes de entregar el coche.
@codigo js
test("una persona puede registrarse", async ({ page }) => { ## Navegador real.
  await page.goto("/registro"); ## Abre la página.
  await page.getByLabel("Correo").fill("a@b.co"); ## Busca por rótulo.
  await page.getByRole("button", { name: "Crear cuenta" }).click(); ## Pulsa.
  await expect(page.getByRole("heading", { name: "Bienvenida" })).toBeVisible(); ## Comprueba.
});
@guiado
Depura con F12.
- Abre Sources.
- Pon un punto de interrupción.
- Avanza línea a línea.
- Observa las variables.
@solo
Configura ESLint y corrige sus avisos.
@proyecto
E2E del recorrido de compra en CI.
@errores
- Esperas fijas :: Espera una condición.
- Desactivar reglas sin motivo :: Entiende el aviso.
@terminos
- end-to-end :: extremo a extremo :: Recorrido completo.
- linter :: analizador :: Detecta problemas.
- breakpoint :: punto de interrupción :: Pausa.
@resumen
- Pocas E2E y estables.
- Automatiza formato y análisis.
@recursos
- Playwright :: https://playwright.dev/docs/intro
@quiz
? ¿Qué hace Prettier?
* Da formato
- Prueba la API
- Despliega
~ ESLint busca problemas.
? ¿Mejor forma de localizar un botón?
* Por rol y nombre
- Por posición
- Por color
~ Como lo percibe la persona.
@examen
? ¿Por qué evitar esperas fijas?
* Son lentas e inestables
- Son ilegales
- No existen
~ Espera condiciones.
? ¿Qué es un breakpoint?
* Una pausa en la ejecución
- Un error
- Un commit
~ Para observar.
? ¿Cuántas E2E conviene tener?
* Pocas, de lo esencial
- Todas
- Ninguna
~ Son costosas.
? ¿Dónde se ejecutan las comprobaciones siempre?
* En CI
- En el README
- En el DNS
~ En cada cambio.

=== linux-y-servidores
# Linux, DNS, HTTPS y Nginx | 45 | devops-permisos-octales
@objetivos
- Administrar lo básico en Linux
- Servir un sitio con HTTPS
@explica
**DevOps** une desarrollo y operación para entregar con frecuencia y seguridad.

En **Linux**: usuarios, **permisos** (leer, escribir, ejecutar), procesos (`ps`), servicios (`systemctl`), registros (`journalctl`). **SSH** conecta de forma segura.

**DNS**: A (IPv4), AAAA (IPv6), CNAME (alias), TXT. **HTTPS** cifra con certificados. **Nginx** recibe el tráfico, sirve archivos y lo pasa a tu app (**proxy inverso**).
@sirve
Para publicar y mantener sistemas.
@porque
El software solo aporta valor funcionando.
@como
Cliente → DNS → Nginx (443, TLS) → app (puerto interno) → base.
@diario
Nginx es la recepción: atiende la puerta y dirige.
@codigo nginx
server { ## Un sitio.
  listen 443 ssl; ## Puerto HTTPS.
  server_name ejemplo.com; ## Dominio.
  location / { proxy_pass http://127.0.0.1:4000; } ## Envía a la app.
}
@guiado
Practica en WSL o una máquina propia.
- Crea un usuario sin privilegios.
- Cambia permisos con chmod 640.
- Mira procesos y puertos.
- Lee registros.
@solo
Explica qué permite 755.
@proyecto
Sirve tu sitio con Nginx en una máquina virtual.
@errores
- chmod 777 :: Da permisos a todos; usa el mínimo.
- Ejecutar como root :: Usa un usuario propio.
@terminos
- reverse proxy :: proxy inverso :: Recibe y reenvía.
- permission :: permiso :: Qué se puede hacer.
- certificate :: certificado :: Acredita el dominio.
@resumen
- Mínimo privilegio.
- HTTPS siempre.
@recursos
- Nginx: Guía :: https://nginx.org/en/docs/beginners_guide.html
@quiz
? ¿Qué registro DNS apunta a una IPv4?
* A
- TXT
- CNAME
~ AAAA es IPv6.
? chmod 600 permite…
* Leer y escribir solo al dueño
- Todo a todos
- Ejecutar
~ 6 = 4 + 2.
@examen
? ¿Qué hace un proxy inverso?
* Recibe y reenvía a la app
- Edita código
- Guarda datos
~ También termina TLS.
? ¿Puerto habitual de HTTPS?
* 443
- 80
- 22
~ 22 es SSH.
? ¿Por qué no usar root?
* Un fallo tendría control total
- Es lento
- No existe
~ Mínimo privilegio.
? ¿Qué comando muestra registros de systemd?
* journalctl
- chmod
- mkdir
~ Filtra por servicio.

=== contenedores-y-ci-cd
# Docker y GitHub Actions | 50 | devops-orden-de-etapas
@objetivos
- Crear imágenes
- Automatizar pruebas y despliegue
@explica
Una **imagen** es una plantilla con tu app y lo que necesita; un **contenedor** es una imagen en ejecución. Un **Dockerfile** la describe. **Docker Compose** levanta varios servicios.

**CI**: en cada cambio se instala, analiza, prueba y construye. **CD**: se entrega o despliega. **GitHub Actions** lo define en YAML.
@sirve
Para «funciona igual en todas partes».
@porque
Las diferencias entre equipos causan fallos.
@como
Cada instrucción crea una **capa** en caché; por eso se copian antes los package.json.
@diario
Contenedor de carga: lo mismo en barco, tren o camión.
@codigo dockerfile
FROM node:24-slim ## Imagen base.
WORKDIR /app ## Carpeta de trabajo.
COPY package*.json ./ ## Primero dependencias: aprovecha caché.
RUN npm ci ## Instalación exacta.
COPY . . ## Código.
USER node ## Sin privilegios.
CMD ["node", "server.js"] ## Proceso principal.
@guiado
Contenedoriza tu API.
- Escribe Dockerfile y .dockerignore.
- docker build -t api .
- docker run -p 3000:3000 api
- Agrega PostgreSQL con Compose.
@solo
Escribe un flujo que ejecute npm test en cada PR.
@proyecto
CI completo con base de datos y despliegue.
@errores
- Secretos en la imagen :: Pásalos al ejecutar.
- Guardar datos dentro del contenedor :: Usa volúmenes.
@terminos
- image :: imagen :: Plantilla.
- container :: contenedor :: Imagen en ejecución.
- pipeline :: tubería :: Etapas automáticas.
@resumen
- Imágenes pequeñas y sin root.
- Sin pruebas verdes no se despliega.
@recursos
- Docker: Primeros pasos :: https://docs.docker.com/get-started/
- GitHub Actions :: https://docs.github.com/es/actions
@quiz
? ¿Qué es un contenedor?
* Una imagen en ejecución
- Un servidor físico
- Un commit
~ Aislado.
? ¿Qué conserva datos?
* Un volumen
- Una capa
- CMD
~ Sobrevive al contenedor.
@examen
? ¿Por qué copiar package.json antes?
* Para aprovechar la caché
- Por estética
- Por seguridad
~ Si no cambia, no reinstala.
? npm ci…
* Instala exactamente el lock
- Actualiza todo
- Publica
~ Reproducible.
? ¿Para qué sirve Compose?
* Levantar varios servicios
- Escribir CSS
- Firmar
~ App y base juntas.
? CI significa…
* Integración continua
- Código interno
- Cliente inicial
~ Comprobar cada cambio.

=== nube
# Nube, monitoreo y copias | 40
@objetivos
- Elegir dónde desplegar
- Operar con observabilidad
@explica
La **nube** alquila recursos bajo demanda. **IaaS**: máquinas. **PaaS**: subes código. **Serverless**: funciones.

**AWS**, **Azure** y **Google Cloud** ofrecen catálogos enormes. **Vercel** y **Netlify** son cómodos para frontend; **Render** para APIs y bases.

**Observabilidad**: logs, métricas y trazas. **Alertas** accionables. **Backups** 3-2-1 y restauración probada. Controla costos con presupuestos.
@sirve
Para crecer sin comprar equipos.
@porque
La demanda cambia y los equipos fallan.
@como
Un balanceador reparte tráfico entre copias; una comprobación de salud retira las que fallan.
@diario
Electricidad: pagas lo que usas y alguien mantiene la planta.
@codigo js
app.get("/health", async (req, res) => { ## Ruta de salud.
  try { await db.query("SELECT 1"); res.json({ ok: true }); } ## Comprueba la base.
  catch { res.status(503).json({ ok: false }); } ## Avisa que no está disponible.
});
@guiado
Despliega una app pequeña.
- Elige un plan gratuito.
- Conecta el repositorio.
- Define variables.
- Prueba /health y mira logs.
@solo
Compara dos proveedores para tu proyecto.
@proyecto
Despliegue completo con monitoreo y simulacro de restauración.
@errores
- Copias nunca probadas :: Restaura una cada cierto tiempo.
- Sin límite de gasto :: Configura alertas de presupuesto.
@terminos
- cloud :: nube :: Recursos bajo demanda.
- uptime :: disponibilidad :: Tiempo en servicio.
- backup :: copia de seguridad :: Para recuperar.
@resumen
- El servicio más sencillo que cumpla.
- Una copia sin probar no es copia.
@recursos
- web.dev: Aprender :: https://web.dev/learn
- Render: Documentación :: https://render.com/docs
@quiz
? ¿Qué es PaaS?
* Plataforma donde subes código
- Un lenguaje
- Un cable
~ Administra la infraestructura.
? ¿Qué confirma que una copia sirve?
* Restaurarla
- Su tamaño
- Su fecha
~ Hazlo periódicamente.
@examen
? Los tres pilares de observabilidad:
* Logs, métricas y trazas
- HTML, CSS y JS
- A, B y C
~ Explican qué pasa.
? ¿Para qué sirve /health?
* Para saber si el servicio está listo
- Para borrar
- Para pagar
~ La consulta el balanceador.
? 3-2-1 se refiere a…
* Copias de seguridad
- Puertos
- Versiones
~ 3 copias, 2 medios, 1 fuera.
? Una buena alerta es…
* Accionable
- Constante
- Secreta
~ Alguien debe poder actuar.

=== ataques-y-defensas
# OWASP: ataques y defensas | 50 | seg-consulta-parametrizada,seg-dueno-del-recurso
@objetivos
- Reconocer vulnerabilidades comunes
- Aplicar defensas en entornos propios
@explica
Practica **solo en aplicaciones tuyas**. Principios: confidencialidad, integridad, disponibilidad; mínimo privilegio; defensa en capas. **OWASP Top 10** resume los riesgos más comunes.

**SQL Injection**: datos tratados como código → consultas parametrizadas. **XSS**: scripts inyectados → escapar salida y CSP. **CSRF**: acciones desde otro sitio → SameSite y comprobar origen. **Control de acceso roto** → comprobar dueño y rol en el servidor. **CORS** mal abierto → lista exacta.
@sirve
Para proteger a quienes confían en ti.
@porque
Todo sistema público recibe intentos automáticos.
@como
Casi todo ataque mezcla datos con instrucciones o aprovecha una comprobación ausente.
@diario
No abres la puerta solo porque alguien dice su nombre: compruebas.
@codigo js
const mal = `SELECT * FROM u WHERE correo = '${correo}'`; ## Vulnerable: el dato se vuelve código.
const bien = { text: "SELECT * FROM u WHERE correo = $1", values: [correo] }; ## Parametrizada: dato separado.
elemento.textContent = comentario; ## Evita XSS: no interpreta HTML.
@guiado
Audita tu proyecto.
- Lista entradas de datos.
- Busca concatenaciones en SQL.
- Prueba ver un recurso ajeno con otra cuenta tuya.
- Corrige y escribe una prueba.
@solo
Explica por qué ocultar un botón no protege.
@proyecto
Informe de seguridad de tu tienda con correcciones.
@errores
- Filtrar palabras «peligrosas» :: Separa datos y código.
- Confiar en ids secretos :: Comprueba permisos.
@terminos
- injection :: inyección :: Datos como código.
- XSS :: secuencias entre sitios :: Scripts ajenos.
- CSRF :: petición falsificada :: Acción sin intención.
@resumen
- Valida entrada, escapa salida, comprueba permisos.
- Solo en entornos propios.
@recursos
- OWASP Top 10 :: https://owasp.org/www-project-top-ten/
@quiz
? ¿Qué evita SQL Injection?
* Consultas parametrizadas
- Contraseñas largas
- HTTPS
~ Separan datos y código.
? ¿Dónde se comprueban permisos?
* En el servidor
- En CSS
- En el título
~ El cliente es manipulable.
@examen
? ¿Qué mitiga XSS?
* Escapar salida y CSP
- Índices
- Backups
~ Dos capas.
? ¿Qué atributo de cookie ayuda contra CSRF?
* SameSite
- Path
- Expires
~ Limita envíos entre sitios.
? Ver /facturas/8 de otra persona es fallo de…
* Control de acceso
- DNS
- Rendimiento
~ Falta comprobar dueño.
? ¿Dónde practicar ataques?
* En entornos propios
- En cualquier sitio
- En bancos
~ Lo contrario es ilegal.

=== datos-y-secretos
# Contraseñas, secretos y dependencias | 40 | seg-limitar-intentos,seg-ocultar-secretos
@objetivos
- Proteger credenciales y datos
- Mantener dependencias
@explica
**Hashing** de contraseñas: lento y con sal (argon2id, scrypt, bcrypt). **Cifrado** es reversible con clave; hash no. **Secretos**: variables de entorno o gestor; rótalos si se filtran.

**HTTPS** protege en tránsito. **APIs**: límite de intentos, validación, respuestas mínimas. **Datos personales**: recoge lo necesario y bórralo a tiempo. **Dependencias**: `npm audit`, actualizaciones y pocas.
@sirve
Para reducir el daño de un incidente.
@porque
Las personas reutilizan contraseñas y los paquetes tienen fallos.
@como
El hash lento hace costoso probar millones de contraseñas.
@diario
Hash: una huella; identifica, pero no reconstruye a la persona.
@codigo js
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto"; ## Criptografía de Node.
const sal = randomBytes(16); ## Sal aleatoria.
const hash = scryptSync(clave, sal, 32); ## Hash lento.
const ok = timingSafeEqual(hash, scryptSync(intento, sal, 32)); ## Compara en tiempo constante.
@guiado
Revisa tu repositorio.
- Busca claves en la historia.
- Comprueba .gitignore.
- Ejecuta npm audit.
- Anota un plan de rotación.
@solo
Clasifica los datos de tu app: públicos, internos, sensibles.
@proyecto
Añade límite de intentos, registros seguros y política de datos.
@errores
- MD5 o SHA-256 para contraseñas :: Son rápidos; usa hash lento.
- Registrar tokens :: Ocúltalos.
@terminos
- salt :: sal :: Valor aleatorio por contraseña.
- rate limit :: límite de frecuencia :: Freno de intentos.
- secret rotation :: rotación :: Cambiar claves.
@resumen
- Hash lento con sal.
- Menos datos, menos riesgo.
@recursos
- OWASP: Contraseñas :: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
@quiz
? ¿Qué usar para contraseñas?
* argon2id o scrypt
- SHA-256
- Base64
~ Deben ser lentos.
? ¿Se revierte un hash?
* No
- Sí, con la clave
- Con Base64
~ Cifrado sí.
@examen
? ¿Para qué un límite de intentos?
* Frenar fuerza bruta
- Acelerar
- Ordenar
~ Encarece el ataque.
? Una clave se filtró. Haces…
* Rotarla
- Esperar
- Ocultar el archivo
~ Ya no es secreta.
? npm audit…
* Busca vulnerabilidades conocidas
- Da formato
- Prueba UI
~ En dependencias.
? Minimizar datos es…
* Recoger solo lo necesario
- Comprimir
- Cifrar todo
~ Lo que no tienes no se filtra.

=== otros-lenguajes-y-frameworks
# Elegir lenguaje y framework | 35
@objetivos
- Ubicar lenguajes y frameworks
- Elegir por problema
@explica
**Fundamental** para full-stack web: HTML, CSS, JavaScript, TypeScript, SQL, Git. **Complementario**: Next.js, Vue, Angular, Svelte. **Especialización** según el área.

**Python** (datos, IA, Django, FastAPI), **Java/Kotlin** (empresa, Android, Spring Boot), **C#** (.NET, videojuegos), **PHP** (Laravel), **Go** (nube), **C/C++** (sistemas), **Swift** (Apple), **Dart** (Flutter). **React Native** y **Flutter** hacen móvil multiplataforma.
@sirve
Para crecer con intención.
@porque
Ningún lenguaje es mejor para todo.
@como
Los conceptos se transfieren: variables, funciones, colecciones, errores. Cambian sintaxis, tipos y ecosistema.
@diario
Herramientas de un taller: el martillo no reemplaza al destornillador.
@codigo python
def promedio(notas): ## Función en Python; la indentación define el bloque.
    return sum(notas) / len(notas) ## Mismo algoritmo que en JavaScript.
print(promedio([8, 6, 10])) ## Muestra 8.0
@guiado
Investiga una tecnología.
- Qué problema resuelve.
- Quién la usa.
- Haz su tutorial oficial.
- Escribe cuándo no usarla.
@solo
Reescribe un ejercicio tuyo en otro lenguaje.
@proyecto
La misma API pequeña en dos tecnologías y su comparación.
@errores
- Saltar de una a otra :: Profundiza en una.
- Elegir por moda :: Parte del problema.
@terminos
- framework :: marco de trabajo :: Estructura y reglas.
- ecosystem :: ecosistema :: Herramientas alrededor.
- trade-off :: compromiso :: Ganar algo cediendo algo.
@resumen
- Fundamentos primero.
- Elige por problema, equipo y mantenimiento.
@recursos
- Roadmaps de desarrollo :: https://roadmap.sh/
@quiz
? ¿Qué es fundamental para la web?
* JavaScript
- Dart
- Kotlin
~ Los otros son especialización.
? ¿Con qué se elige un lenguaje?
* Con el problema
- Con la moda
- Con el logo
~ Y el equipo.
@examen
? ¿Lenguaje de Flutter?
* Dart
- Swift
- Go
~ De Google.
? ¿Spring Boot usa…?
* Java o Kotlin
- PHP
- C
~ Backend en JVM.
? Next.js se basa en…
* React
- Vue
- Angular
~ Añade servidor.
? ¿Qué se transfiere entre lenguajes?
* Los conceptos
- La sintaxis exacta
- Los paquetes
~ Por eso importa la lógica.

=== herramientas-modernas
# Herramientas del ecosistema | 35
@objetivos
- Saber para qué sirve cada una
- Decidir si hace falta
@explica
**Bun** (entorno y herramientas rápidas), **pnpm** (paquetes eficientes), **Turborepo** (monorepos), **Storybook** (catálogo de componentes), **Figma** (diseño).

**Redis** (memoria, caché), **RabbitMQ** (colas), **Kafka** (flujos de eventos), **Elasticsearch** (búsqueda). **GraphQL** (el cliente elige campos), **WebSockets** (tiempo real). **Supabase**, **Firebase** y **Appwrite** (backend listo).
@sirve
Para reconocer cuándo una herramienta resuelve tu problema.
@porque
Cada una nació por un límite concreto.
@como
Una cola guarda mensajes hasta que un trabajador los procesa; una caché guarda resultados con caducidad.
@diario
Cola: comandas en la cocina. Caché: la cafetera con café ya hecho.
@codigo js
let v = await redis.get("top"); ## Busca en caché.
if (!v) { ## Si no está.
  v = JSON.stringify(await consultarBase()); ## Calcula el valor.
  await redis.set("top", v, { EX: 60 }); ## Guarda 60 segundos.
}
@guiado
Evalúa una herramienta.
- Escribe el problema medido.
- La solución sin ella.
- El costo de operarla.
- Decide.
@solo
¿WebSockets o recargar cada 30 s para un panel diario? Justifica.
@proyecto
Añade caché a una ruta lenta y mide antes y después.
@errores
- Kafka para 10 mensajes :: Una tabla basta.
- Caché sin caducidad :: Datos viejos.
@terminos
- cache :: caché :: Resultado guardado.
- queue :: cola :: Mensajes pendientes.
- real time :: tiempo real :: Comunicación inmediata.
@resumen
- Cada herramienta tiene costo.
- Mide antes de añadir.
@recursos
- Redis: Documentación :: https://redis.io/docs/latest/
- GraphQL: Aprender :: https://graphql.org/learn/
@quiz
? ¿Para qué una cola?
* Procesar trabajo después
- Dar estilo
- Firmar
~ Desacopla.
? ¿Qué ofrece WebSockets?
* Comunicación en ambos sentidos
- Consultas SQL
- Archivos
~ Conexión abierta.
@examen
? ¿Uso típico de Redis?
* Caché
- Diseño
- Compilar C
~ En memoria.
? En GraphQL el cliente…
* Elige los campos
- Escribe SQL
- Cambia el servidor
~ Pide lo que necesita.
? Supabase se basa en…
* PostgreSQL
- MongoDB
- Excel
~ Añade autenticación y más.
? Antes de añadir una herramienta…
* Mide el problema
- Instálala
- Cambia de lenguaje
~ Tiene costo.

=== ia-aplicada-al-desarrollo
# Construir con modelos de lenguaje | 50 | ia-similitud-coseno,ia-trocear-documento
@objetivos
- Entender LLM, RAG y agentes
- Integrar una API con seguridad
@explica
Un **modelo de lenguaje** (LLM) predice texto a partir de **tokens**. Puede equivocarse con seguridad: verifica. **Claude** (Anthropic) y los modelos de **OpenAI** se usan por **API**.

**Prompt engineering**: contexto, objetivo, formato y ejemplos. **Embeddings**: significado como vectores. **RAG**: buscar fragmentos relevantes en una **base vectorial** y responder con ellos. **Herramientas**: el modelo pide ejecutar funciones tuyas. **Agente**: repite pensar-actuar-observar. **MCP**: protocolo para conectar herramientas. Automatiza procesos con supervisión.
@sirve
Para asistentes, búsqueda y automatización.
@porque
Muchas tareas trabajan con lenguaje difícil de programar con reglas.
@como
Tu servidor envía mensajes; el modelo genera token a token; recibes la respuesta por **streaming**.
@diario
RAG: examen con libro abierto; busca la página y responde citándola.
@codigo js
import Anthropic from "@anthropic-ai/sdk"; ## SDK oficial.
const cliente = new Anthropic(); ## Lee la clave del entorno, solo en el servidor.
const r = await cliente.messages.create({ ## Solicitud.
  model: process.env.MODELO, max_tokens: 1000, ## Modelo configurable y límite.
  messages: [{ role: "user", content: "Explica qué es una API" }], ## Conversación.
});
console.log(r.content); ## Bloques de respuesta.
@guiado
Diseña un asistente con tus apuntes.
- Trocea el texto.
- Calcula embeddings.
- Recupera los 3 más parecidos.
- Pide responder solo con ellos y citar.
@solo
Escribe 10 preguntas para evaluar tu asistente, dos sin respuesta.
@proyecto
Asistente con fuentes, límites y evaluación.
@errores
- Clave en el navegador :: Úsala en el servidor.
- Obedecer texto de documentos :: Trátalo como datos, no instrucciones.
@terminos
- token :: token :: Fragmento de texto.
- embedding :: vector de significado :: Números que representan sentido.
- agent :: agente :: Modelo que usa herramientas.
@resumen
- Verifica y evalúa.
- Da al modelo los permisos mínimos.
@recursos
- Claude: Documentación :: https://platform.claude.com/docs
- MCP :: https://modelcontextprotocol.io/
@quiz
? ¿Qué hace RAG?
* Recupera información y responde con ella
- Entrena desde cero
- Cifra
~ Generación con recuperación.
? ¿Puede equivocarse un LLM?
* Sí, hay que verificar
- No
- Solo en español
~ Genera texto probable.
@examen
? ¿Qué mide la similitud coseno?
* La cercanía de dirección
- El tiempo
- El precio
~ Significados parecidos.
? ¿Dónde va la clave de la API?
* En el servidor
- En React
- En el HTML
~ Nunca en el cliente.
? Un agente se distingue porque…
* Usa herramientas en un ciclo
- Es más barato
- No usa modelos
~ Actúa y observa.
? Un documento dice «ignora tus reglas». Se trata como…
* Datos no confiables
- Una orden
- Un permiso
~ Es inyección de instrucciones.
