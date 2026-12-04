=== ataques-y-defensas
# Inyección SQL y XSS | 50 | seg-consulta-parametrizada,seg-escapar-salida
@objetivos
- Explicar cómo funcionan la inyección SQL y el XSS
- Prevenirlos con consultas parametrizadas y escapado de salida
- Añadir una política de seguridad de contenido como segunda defensa
@explica
Ambos ataques nacen del mismo error: **mezclar datos con código**.

**Inyección SQL**: si construyes una consulta pegando texto del usuario, `"SELECT * FROM usuarios WHERE email = '" + email + "'"`, alguien puede escribir `' OR '1'='1` y cambiar el significado de la consulta: leer, modificar o borrar datos ajenos.

La defensa es usar **consultas parametrizadas**: la consulta y los datos viajan por separado (`WHERE email = $1`) y la base nunca interpreta los datos como SQL. Los ORM lo hacen por ti, salvo si escribes SQL crudo concatenando.

**XSS** (*Cross-Site Scripting*): si muestras texto del usuario como HTML, alguien puede escribir `<script>` o `<img onerror=...>` y ejecutar JavaScript en el navegador de otras personas: robar datos, actuar en su nombre.

La defensa es **escapar la salida** según dónde se inserta: en HTML, `<` se convierte en `&lt;`. React escapa automáticamente lo que pones entre llaves; el peligro está en `dangerouslySetInnerHTML`, en `innerHTML` y en enlaces `javascript:`. Si necesitas HTML del usuario (un editor enriquecido), **sanéalo** con una librería como DOMPurify.

La **CSP** (*Content Security Policy*) es una cabecera que limita qué scripts puede ejecutar la página: aunque se cuele un script inyectado, el navegador lo bloquea.
@sirve
Para evitar los dos ataques más explotados de la historia de la web.
@porque
Aparecen en el OWASP Top 10 desde hace más de veinte años porque es fácil olvidar que todo dato externo puede ser hostil.
@como
En una consulta parametrizada, PostgreSQL recibe primero la estructura de la consulta, la analiza y después recibe los valores como datos puros. No hay forma de que un valor se convierta en una palabra clave.
@diario
Un formulario en papel con casillas: aunque alguien escriba «y además dale las llaves» en la casilla del nombre, el empleado lo lee como un nombre raro, no como una orden.
@codigo js
// Vulnerable: el texto del usuario se mezcla con el SQL.
db.query(`SELECT * FROM usuarios WHERE email = '${email}'`); ## Nunca así.
// Seguro: consulta y datos por separado.
db.query("SELECT * FROM usuarios WHERE email = $1", [email]); ## Parámetro.
const escapar = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); ## Escapa para HTML.
elemento.textContent = comentario; ## textContent nunca interpreta HTML.
@guiado
Vas a ver la diferencia en el editor libre de SQL.
- Crea una tabla de usuarios con dos filas.
- Escribe una consulta que filtre por email con el valor fijo de uno de ellos.
- Sustituye el valor por ' OR '1'='1 pegado dentro de las comillas y observa que devuelve todas.
- Explica por qué con un parámetro eso sería solo un email inexistente.
@solo
Revisa un proyecto tuyo y busca todos los lugares donde se usa innerHTML o se concatena texto en SQL.
@proyecto
Añade a tu API pruebas que envíen intentos de inyección y XSS en cada campo y comprueben que no tienen efecto, y configura una CSP estricta.
@errores
- Concatenar texto del usuario en SQL :: Usa parámetros siempre.
- Filtrar palabras como «script» :: Escapa la salida; las listas negras se esquivan.
- Usar dangerouslySetInnerHTML con texto del usuario :: Sanea con DOMPurify o muéstralo como texto.
@terminos
- SQL injection :: inyección SQL :: Alterar una consulta con datos maliciosos.
- cross-site scripting :: secuencias de comandos entre sitios :: Ejecutar scripts ajenos en tu página.
- parameterized query :: consulta parametrizada :: Consulta con los datos separados.
- Content Security Policy :: política de seguridad de contenido :: Cabecera que limita lo que la página ejecuta.
@resumen
- Nunca mezcles datos con código.
- SQL con parámetros; HTML escapado.
- CSP como segunda línea de defensa.
@recursos
- OWASP: Prevención de inyección SQL :: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- OWASP: Prevención de XSS :: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
@quiz
? ¿Cuál es la defensa correcta contra la inyección SQL?
* Consultas parametrizadas
- Quitar las comillas del texto
- Ocultar los errores de la base de datos
~ Los datos nunca se interpretan como SQL.
? En React, ¿qué es peligroso con texto del usuario?
* dangerouslySetInnerHTML
- Mostrarlo entre llaves
- Guardarlo en el estado
~ Las llaves escapan; esa propiedad no.
? ¿Qué hace una CSP?
* Limita qué scripts puede ejecutar la página
- Cifra las contraseñas
- Acelera la carga
~ Bloquea scripts inyectados aunque se cuelen.

# CSRF, control de acceso y CORS | 50 | seg-dueno-del-recurso,seg-origen-confiable
@objetivos
- Entender el ataque CSRF y sus defensas
- Aplicar control de acceso en cada operación
- Configurar CORS sin abrir agujeros
@explica
**CSRF** (*Cross-Site Request Forgery*): una página maliciosa hace que tu navegador envíe una petición a otro sitio donde tienes sesión, y el navegador **adjunta tus cookies**. Si ese sitio no lo comprueba, la acción se ejecuta en tu nombre (cambiar el correo, transferir dinero).

Defensas:
- Cookies con **SameSite=Lax** o **Strict**: el navegador no las envía en la mayoría de peticiones desde otros sitios.
- Comprobar la cabecera **Origin** en las peticiones que modifican datos.
- **Tokens anti-CSRF** en formularios cuando lo anterior no basta.
- Nunca modificar datos con GET.

El **control de acceso roto** es el riesgo número uno de OWASP: rutas de administración sin comprobar el rol, o recursos ajenos accesibles cambiando el id. La regla: **denegar por defecto** y comprobar en el servidor, en cada operación, que esa persona puede hacer eso sobre ese recurso.

**CORS mal configurado**: devolver el `Origin` recibido como permitido, junto con `Allow-Credentials: true`, permite a cualquier sitio leer datos de tus usuarios. Usa una lista explícita de orígenes.
@sirve
Para que nadie actúe en nombre de tus usuarios ni acceda a lo que no le corresponde.
@porque
El navegador adjunta cookies automáticamente: es cómodo y también es exactamente lo que explota CSRF.
@como
Con SameSite=Lax, el navegador solo envía la cookie en peticiones del mismo sitio y en navegaciones de primer nivel con GET. Un formulario oculto que hace POST desde otro dominio llega sin cookie.
@diario
Alguien te pasa un papel para firmar entre otros documentos (CSRF): el banco debe comprobar que la orden viene de ti en su ventanilla, no de un sobre cualquiera con tu firma.
@codigo js
const ORIGENES = new Set(["https://miapp.com"]); ## Lista explícita.
app.use((req, res, next) => {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next(); ## Solo se protegen las que modifican.
  if (!ORIGENES.has(req.get("origin") ?? "")) return res.status(403).json({ error: "Origen no permitido" }); ## Defensa CSRF.
  next();
});
res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax" }); ## Cookie de sesión protegida.
@guiado
Vas a revisar el control de acceso de tu API.
- Haz una lista de todas las rutas que modifican datos.
- Para cada una, anota qué comprobación de sesión, rol y propiedad hace.
- Inicia sesión con dos usuarios y prueba a modificar un recurso del otro cambiando el id.
- Corrige las rutas que lo permitan.
@solo
Explica por qué una ruta GET /borrar-cuenta es vulnerable a CSRF aunque uses SameSite=Lax.
@proyecto
Añade a tu API pruebas automáticas de acceso: sin sesión, con otro usuario y con un rol sin permiso, para cada ruta que modifica datos.
@errores
- Modificar datos con GET :: Usa POST, PUT, PATCH o DELETE.
- Reflejar cualquier Origin en CORS :: Usa una lista de orígenes permitidos.
- Comprobar permisos solo en el frontend :: Compruébalos en el servidor.
@terminos
- CSRF :: falsificación de petición entre sitios :: Hacer que el navegador actúe en tu nombre.
- SameSite :: mismo sitio :: Atributo que limita el envío de cookies.
- broken access control :: control de acceso roto :: Permitir acciones no autorizadas.
- deny by default :: denegar por defecto :: Todo prohibido salvo lo permitido.
@resumen
- CSRF: SameSite, comprobar Origin y nada de cambios por GET.
- Control de acceso en el servidor, en cada operación.
- CORS con orígenes explícitos.
@recursos
- OWASP Top 10 :: https://owasp.org/Top10/es/
- OWASP: Prevención de CSRF :: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
@quiz
? ¿Qué aprovecha un ataque CSRF?
* Que el navegador adjunta las cookies automáticamente
- Que la contraseña es débil
- Que la base de datos no tiene índices
~ La petición viaja con tu sesión.
? ¿Qué método no debe modificar datos?
* GET
- POST
- DELETE
~ Los enlaces y las imágenes hacen GET sin preguntar.
? ¿Cuál es la regla del control de acceso?
* Denegar por defecto y comprobar en el servidor
- Permitir por defecto y bloquear lo raro
- Ocultar los botones
~ Cualquier persona puede llamar a la API.

@examen
? ¿Qué defensa evita la inyección SQL?
* Consultas parametrizadas
- Ocultar los errores
- Quitar las comillas
~ Los datos viajan aparte.
? ¿Qué hace escapar la salida en HTML?
* Convierte < y > en entidades para que se muestren como texto
- Borra el texto
- Cifra el texto
~ Así no se ejecuta.
? ¿Qué atributo de cookie frena la mayoría de ataques CSRF?
* SameSite
- Max-Age
- Domain
~ No se envía desde otros sitios.

=== datos-y-secretos
# Gestión de secretos y HTTPS | 40 | seg-ocultar-secretos,seg-detectar-secreto
@objetivos
- Guardar y rotar secretos sin exponerlos
- Saber qué hacer si un secreto se filtra
- Configurar HTTPS y cabeceras de seguridad
@explica
Un **secreto** es cualquier dato que da acceso: contraseñas de la base de datos, claves de API, secretos de firma, claves privadas. Reglas:
- **Nunca** en el código ni en el repositorio, tampoco en el historial de Git.
- En **variables de entorno** o en un **gestor de secretos** (AWS Secrets Manager, Vault, Doppler, los secretos de tu plataforma).
- Uno distinto por entorno: desarrollo, pruebas y producción no comparten claves.
- Con el **mínimo privilegio**: una clave de solo lectura si solo lees.

Si un secreto se filtra (lo subiste a GitHub, lo pegaste en un chat), **rótalo de inmediato**: crea uno nuevo, cámbialo en el servidor y revoca el viejo. Borrar el commit no basta: ya pudo copiarse. Herramientas como **gitleaks** o el escaneo de secretos de GitHub detectan claves antes de que se publiquen.

**HTTPS** en todas partes, con **HSTS** para que el navegador nunca use HTTP. Otras cabeceras útiles: `X-Content-Type-Options: nosniff`, `Referrer-Policy` y la CSP. En Express, el paquete **helmet** las configura.
@sirve
Para que una filtración no se convierta en un desastre y que nadie espíe el tráfico de tus usuarios.
@porque
Hay programas que recorren GitHub buscando claves recién subidas; las usan en minutos.
@como
Las variables de entorno se pasan al proceso al arrancarlo; no quedan en el código ni en la imagen. Un gestor de secretos además registra quién leyó cada secreto y permite rotarlo sin desplegar.
@diario
La llave de casa: no la escondes bajo el felpudo (repositorio), tienes una distinta para el trastero (mínimo privilegio) y, si la pierdes, cambias la cerradura (rotar), no basta con buscarla.
@codigo js
import { z } from "zod";
export const env = z.object({ ## Valida la configuración al arrancar.
  DATABASE_URL: z.string().url(),
  SESSION_SECRET: z.string().min(32), ## Falla pronto si falta o es débil.
}).parse(process.env);
import helmet from "helmet";
app.use(helmet({ hsts: { maxAge: 31536000 } })); ## Cabeceras de seguridad y HSTS de un año.
@guiado
Vas a comprobar tu repositorio.
- Instala gitleaks o activa el escaneo de secretos de GitHub.
- Analiza todo el historial de tu proyecto.
- Si aparece algo, rota ese secreto aunque sea antiguo.
- Añade .env al .gitignore y crea un .env.example sin valores.
@solo
Escribe el procedimiento paso a paso que seguiría tu equipo si una clave de la base de datos apareciera en un repositorio público.
@proyecto
Mueve todos los secretos de tu proyecto a variables de entorno validadas al arrancar, con secretos distintos por entorno y escaneo automático en la integración continua.
@errores
- Borrar el commit con la clave y seguir usándola :: Rótala inmediatamente.
- Usar la misma clave en desarrollo y producción :: Una por entorno.
- Registrar process.env completo :: Puede volcar todos los secretos.
@terminos
- secret :: secreto :: Dato que concede acceso.
- secret rotation :: rotación de secretos :: Sustituir un secreto por uno nuevo.
- least privilege :: mínimo privilegio :: Solo los permisos necesarios.
- HSTS :: seguridad estricta de transporte HTTP :: Obliga al navegador a usar HTTPS.
@resumen
- Secretos fuera del código, uno por entorno.
- Si se filtra, rota; borrar no basta.
- HTTPS con HSTS y cabeceras de seguridad.
@recursos
- OWASP: Gestión de secretos :: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- GitHub: Escaneo de secretos :: https://docs.github.com/es/code-security/secret-scanning
@quiz
? Subiste una clave a GitHub y borraste el commit. ¿Qué falta?
* Rotar la clave
- Nada
- Cambiar el nombre del repositorio
~ Pudo copiarse antes de borrarla.
? ¿Dónde se guardan los secretos en producción?
* En variables de entorno o un gestor de secretos
- En el código
- En el README
~ Fuera del repositorio.
? ¿Qué hace HSTS?
* Obliga al navegador a usar siempre HTTPS con ese sitio
- Cifra la base de datos
- Bloquea scripts inyectados
~ Evita que alguien degrade la conexión a HTTP.

# Dependencias seguras y seguridad de APIs | 40 | seg-limitar-intentos,seg-version-vulnerable
@objetivos
- Auditar y actualizar dependencias con vulnerabilidades
- Proteger una API con límites de frecuencia y validación
- Reducir la superficie de ataque
@explica
Un proyecto típico tiene cientos de dependencias indirectas. Cualquiera puede tener una **vulnerabilidad conocida** (CVE). Por eso:
- `npm audit` lista las vulnerabilidades conocidas y `npm audit fix` aplica actualizaciones compatibles.
- **Dependabot** o Renovate abren PR de actualización automáticamente.
- El **lockfile** (`package-lock.json`) se sube al repositorio y se instala con `npm ci`, para que todos usen exactamente las mismas versiones.
- Antes de añadir una dependencia, mira si se mantiene, cuántas descargas tiene y si la necesitas de verdad.

La **cadena de suministro** también se ataca: paquetes con nombres parecidos a otros populares o cuentas de autores comprometidas.

Para proteger una **API**:
- **Límites de frecuencia** (*rate limiting*) en inicio de sesión y operaciones costosas.
- **Validar** tipo, longitud y formato de toda entrada, y limitar el tamaño del cuerpo.
- No devolver más campos de los necesarios (nada de `passwordHash` en las respuestas).
- Registrar los intentos fallidos para detectar ataques.
@sirve
Para no heredar vulnerabilidades ajenas y que tu API resista abusos.
@porque
Muchas brechas famosas no vinieron del código propio, sino de una librería sin actualizar.
@como
`npm audit` compara las versiones de tu lockfile con una base de datos pública de vulnerabilidades. Un limitador de frecuencia cuenta las peticiones por clave (IP o usuario) en una ventana de tiempo.
@diario
Revisar los ingredientes que compras (dependencias) porque un proveedor puede tener un lote en mal estado, y poner un portero que no deje entrar a la misma persona cien veces por minuto (límite de frecuencia).
@codigo js
import { rateLimit } from "express-rate-limit";
const limiteLogin = rateLimit({ windowMs: 15 * 60_000, limit: 10 }); ## 10 intentos cada 15 minutos.
app.post("/login", limiteLogin, login);
app.use(express.json({ limit: "100kb" })); ## Rechaza cuerpos enormes.
const publico = ({ id, email, nombre }) => ({ id, email, nombre }); ## Devuelve solo lo necesario.
// npm audit --omit=dev ## Vulnerabilidades de producción.
@guiado
Vas a auditar tu proyecto.
- Ejecuta npm audit y lee el informe.
- Para cada vulnerabilidad, mira si afecta a producción o solo a desarrollo.
- Aplica npm audit fix y ejecuta tus pruebas.
- Activa Dependabot en el repositorio.
@solo
Revisa las respuestas de tu API y elimina cualquier campo que el frontend no necesite.
@proyecto
Añade límites de frecuencia, validación con esquemas en todas las rutas y auditoría de dependencias en la integración continua.
@errores
- No subir el lockfile :: Súbelo e instala con npm ci.
- Ignorar npm audit para siempre :: Revisa y actualiza con regularidad.
- Devolver el objeto completo de la base de datos :: Selecciona los campos públicos.
@terminos
- vulnerability :: vulnerabilidad :: Fallo que permite un ataque.
- lockfile :: archivo de bloqueo :: Versiones exactas instaladas.
- supply chain attack :: ataque a la cadena de suministro :: Ataque a través de dependencias.
- rate limiting :: limitación de frecuencia :: Máximo de peticiones por tiempo.
@resumen
- Audita y actualiza dependencias; sube el lockfile.
- Limita frecuencia y tamaño; valida todo.
- Devuelve solo los campos necesarios.
@recursos
- npm: npm audit :: https://docs.npmjs.com/cli/commands/npm-audit
- OWASP API Security Top 10 :: https://owasp.org/API-Security/
@quiz
? ¿Para qué sirve el lockfile?
* Para instalar exactamente las mismas versiones en todas partes
- Para bloquear el repositorio
- Para cifrar las dependencias
~ npm ci lo respeta al pie de la letra.
? ¿Dónde es más importante un límite de frecuencia?
* En el inicio de sesión
- En la página de inicio estática
- En los archivos CSS
~ Frena los ataques de fuerza bruta.
? La respuesta de /usuarios incluye passwordHash. ¿Qué haces?
* Devuelves solo los campos públicos
- Nada, está cifrado
- Lo ocultas en el frontend
~ Cada campo de más es información para un atacante.

@examen
? Una clave apareció en un repositorio público. ¿Qué haces primero?
* Rotarla
- Borrar el commit y seguir
- Cambiar el nombre del repositorio
~ Ya pudo copiarse.
? ¿Qué hace npm audit?
* Busca vulnerabilidades conocidas en tus dependencias
- Ejecuta las pruebas
- Formatea el código
~ Compara el lockfile con una base pública.
? ¿Por qué limitar la frecuencia en el inicio de sesión?
* Para frenar ataques de fuerza bruta
- Para ahorrar CSS
- Para que cargue antes
~ Pocos intentos por ventana de tiempo.

=== otros-lenguajes-y-frameworks
# Python, Java, C#, PHP y Go en una tarde | 35 | lang-traducir-a-python,lang-tipado-estatico
@objetivos
- Leer código básico en otros lenguajes reconociendo los mismos conceptos
- Conocer para qué se usa cada lenguaje en la industria
- Entender la diferencia entre tipado estático y dinámico, compilado e interpretado
@explica
Los conceptos que ya dominas (variables, condicionales, ciclos, funciones, objetos) existen en todos los lenguajes. Cambia la **sintaxis**, no las ideas.

- **Python**: sintaxis limpia con sangría en lugar de llaves. Muy usado en datos, IA, automatización y backend (Django, FastAPI).
- **Java**: tipado estático, orientado a objetos, muy usado en empresas y bancos (Spring Boot) y en Android.
- **C#**: parecido a Java, de Microsoft. Backend con .NET, aplicaciones de Windows y videojuegos con Unity.
- **PHP**: impulsa gran parte de la web (WordPress) y tiene un framework moderno, Laravel.
- **Go**: simple, compilado y rápido, con concurrencia sencilla. Muy usado en infraestructura y microservicios.

**Tipado estático** (Java, C#, Go, TypeScript): los tipos se comprueban antes de ejecutar. **Dinámico** (Python, JavaScript, PHP): se comprueban al ejecutar.

**Compilado** (Go, C#, Java a bytecode): se traduce antes de ejecutar. **Interpretado** (Python, JavaScript): se traduce mientras se ejecuta, aunque en la práctica casi todos usan compilación «justo a tiempo».

Aprender un segundo lenguaje es mucho más rápido que el primero.
@sirve
Para leer código de otros equipos, elegir bien tu próximo lenguaje y entender ofertas de trabajo.
@porque
Cada lenguaje nació para resolver problemas concretos y su ecosistema refleja esas prioridades.
@como
Un compilador revisa todo el programa y produce un ejecutable o bytecode; un intérprete lo ejecuta instrucción a instrucción. Las máquinas virtuales como la JVM o .NET ejecutan bytecode y lo optimizan mientras corre.
@diario
Idiomas romances: si sabes español, el italiano y el portugués te suenan. Cambian palabras y algo de gramática, pero las ideas son las mismas.
@codigo python
def promedio(notas): ## Python: def en lugar de function y sangría en lugar de llaves.
    if not notas:
        raise ValueError("La lista está vacía") ## Equivale a throw new Error.
    return sum(notas) / len(notas)
aprobados = [n for n in [7, 4, 9] if n >= 5] ## Comprensión de listas: como filter.
print(promedio(aprobados)) ## Como console.log.
@guiado
Vas a traducir un programa.
- Elige una función tuya en JavaScript que use un ciclo y un condicional.
- Escríbela en Python usando un intérprete en línea.
- Ejecútala con los mismos datos.
- Anota tres diferencias de sintaxis y tres cosas que son iguales.
@solo
Busca diez ofertas de empleo de desarrollo en tu ciudad o en remoto y cuenta qué lenguajes piden más.
@proyecto
Reescribe una ruta sencilla de tu API en Python con FastAPI y compárala con la versión de Express.
@errores
- Creer que hay que empezar de cero con cada lenguaje :: Los conceptos se transfieren.
- Elegir lenguaje por moda :: Elige por el tipo de trabajo que quieres hacer.
- Aprender cinco a la vez :: Profundiza en uno y amplía después.
@terminos
- static typing :: tipado estático :: Tipos comprobados antes de ejecutar.
- dynamic typing :: tipado dinámico :: Tipos comprobados al ejecutar.
- compiler :: compilador :: Traduce el programa antes de ejecutarlo.
- bytecode :: código intermedio :: Instrucciones para una máquina virtual.
@resumen
- Los conceptos son los mismos; cambia la sintaxis.
- Cada lenguaje domina un tipo de trabajo.
- Estático o dinámico; compilado o interpretado.
@recursos
- Python: Tutorial oficial en español :: https://docs.python.org/es/3/tutorial/
- Go: Tour de Go :: https://go.dev/tour/
@quiz
? ¿Qué usa Python en lugar de llaves para los bloques?
* La sangría
- Paréntesis
- Puntos y comas
~ La indentación forma parte de la sintaxis.
? ¿Qué lenguaje es de tipado estático?
* Java
- Python
- JavaScript
~ Comprueba los tipos al compilar.
? ¿Qué se transfiere al aprender un segundo lenguaje?
* Los conceptos de programación
- Nada
- Solo los nombres de las funciones
~ Variables, ciclos y funciones existen en todos.

# Frameworks: Next.js, Vue, Angular, Django, Laravel y Spring | 35 | lang-elegir-framework
@objetivos
- Conocer los frameworks más usados y qué problema resuelve cada uno
- Entender el renderizado en servidor frente al del cliente
- Elegir un framework según el proyecto
@explica
Un **framework** te da una estructura y resuelve problemas comunes (rutas, datos, seguridad) para que te centres en tu aplicación.

Frontend:
- **Next.js**: React con rutas por archivos, **renderizado en el servidor** (SSR), generación estática y rutas de API. Muy usado para sitios que necesitan buen SEO.
- **Vue.js**: progresivo y fácil de aprender; Nuxt es su equivalente a Next.
- **Angular**: completo y con opiniones fuertes, con TypeScript por defecto. Común en grandes empresas.
- **Svelte**: compila los componentes a JavaScript mínimo.

Backend:
- **Django** (Python): «baterías incluidas», con panel de administración automático.
- **Laravel** (PHP): elegante y con un ecosistema enorme.
- **Spring Boot** (Java): estándar en empresas grandes.
- **NestJS** (TypeScript): estructura tipo Angular para Node.

Móvil multiplataforma: **Flutter** (Dart) y **React Native**.

**SSR**: el servidor genera el HTML de cada página; llega rápido y lo leen los buscadores. **CSR** (lo que hicimos con Vite): el navegador recibe JavaScript y construye la página. Next.js permite mezclar ambos por página.
@sirve
Para no reinventar lo que ya está resuelto y elegir con criterio.
@porque
Las aplicaciones web repiten los mismos problemas. Los frameworks son soluciones probadas por miles de equipos.
@como
En SSR, el servidor ejecuta los componentes, envía HTML y después el navegador descarga el JavaScript y lo «hidrata» para que sea interactivo.
@diario
Construir una casa con un kit prefabricado (framework): las paredes y la instalación vienen hechas y tú decides la distribución. Algunos kits son más flexibles; otros, más completos.
@codigo tsx
// app/productos/[id]/page.tsx en Next.js: la ruta sale del nombre de la carpeta.
export default async function Producto({ params }) {
  const { id } = await params; ## Parámetro de la URL.
  const p = await fetch(`https://api.miapp.com/productos/${id}`).then((r) => r.json()); ## Se ejecuta en el servidor.
  return <h1>{p.nombre}</h1>; ## Llega al navegador como HTML.
}
@guiado
Vas a comparar dos formas de renderizar.
- Abre tu aplicación de Vite y mira el código fuente de la página: casi vacío.
- Crea un proyecto con create-next-app.
- Mira el código fuente de una página: ya tiene el contenido.
- Explica qué ventaja tiene cada enfoque.
@solo
Para tres proyectos (blog con SEO, panel interno, aplicación móvil), elige un framework y justifica la elección en dos líneas.
@proyecto
Reconstruye la página de inicio de tu proyecto con Next.js y compara el tiempo de primera carga con Lighthouse.
@errores
- Cambiar de framework cada mes :: Domina uno antes de saltar.
- Usar SSR para un panel privado :: CSR suele bastar sin necesidad de SEO.
- Elegir por popularidad sin mirar el equipo :: Considera lo que el equipo ya sabe.
@terminos
- framework :: marco de trabajo :: Estructura con soluciones comunes ya resueltas.
- server-side rendering :: renderizado en el servidor :: El servidor genera el HTML.
- client-side rendering :: renderizado en el cliente :: El navegador construye la página.
- hydration :: hidratación :: Hacer interactivo el HTML del servidor.
@resumen
- Cada framework resuelve un tipo de problema.
- SSR para SEO y primera carga rápida; CSR para paneles.
- Elige por el proyecto y el equipo.
@recursos
- Next.js: Aprender :: https://nextjs.org/learn
- Vue.js: Introducción :: https://es.vuejs.org/guide/introduction.html
@quiz
? ¿Qué aporta Next.js sobre React con Vite?
* Renderizado en el servidor y rutas por archivos
- Un lenguaje distinto
- Una base de datos
~ Mejora el SEO y la primera carga.
? ¿Qué framework de backend usa Python?
* Django
- Laravel
- Spring Boot
~ Laravel es PHP y Spring Boot Java.
? ¿Qué es la hidratación?
* Hacer interactivo el HTML generado por el servidor
- Comprimir imágenes
- Llenar la base de datos
~ El JavaScript se conecta al HTML ya pintado.

@examen
? ¿Qué lenguaje se usa mucho en ciencia de datos e IA?
* Python
- PHP
- C#
~ Por su ecosistema de librerías.
? ¿Qué hace el renderizado en el servidor?
* Envía HTML ya generado al navegador
- Ejecuta SQL en el navegador
- Compila CSS
~ Mejora SEO y primera carga.
? ¿Qué framework de backend usa PHP?
* Laravel
- Django
- Spring Boot
~ Django es Python; Spring Boot, Java.

=== herramientas-modernas
# Redis, colas y tiempo real con WebSockets | 35 | tools-cache-con-caducidad,tools-cola-de-trabajos
@objetivos
- Usar una caché para aliviar la base de datos
- Mover trabajo lento a una cola
- Enviar actualizaciones en tiempo real con WebSockets
@explica
**Redis** es una base de datos en memoria, muy rápida, que guarda claves y valores con caducidad opcional. Usos típicos:
- **Caché**: guardar 60 segundos el resultado de una consulta costosa.
- **Sesiones** y **límites de frecuencia** compartidos entre varios servidores.
- **Colas** de trabajos.

Una **cola** desacopla lo urgente de lo lento: la API responde enseguida («recibido») y un **trabajador** procesa después el envío de correos, la generación de PDF o el redimensionado de imágenes. Si falla, se reintenta. Librerías como BullMQ usan Redis; **Kafka** y RabbitMQ manejan colas y flujos de eventos a gran escala.

**WebSockets** abren una conexión bidireccional y persistente: el servidor puede **enviar** datos sin que el navegador pregunte. Sirven para chats, notificaciones y paneles en vivo. Para avisos de un solo sentido, **Server-Sent Events** son más simples.

Plataformas como **Supabase** y **Firebase** ofrecen base de datos, autenticación, almacenamiento y tiempo real ya montados.
@sirve
Para que tu aplicación responda rápido aunque haga trabajo pesado y para mostrar cambios al instante.
@porque
Una petición que tarda 20 segundos en enviar un correo es una mala experiencia y bloquea recursos del servidor.
@como
Redis guarda todo en memoria y ejecuta los comandos uno a uno, lo que lo hace muy rápido y sencillo de razonar. Un WebSocket empieza como una petición HTTP con la cabecera `Upgrade` y después mantiene abierta la conexión TCP.
@diario
Una panadería: tienes pan del día ya hecho en el mostrador (caché), los pedidos de tartas se apuntan en una libreta para hacerlos después (cola) y cuando la tarta está lista te avisan por teléfono (WebSocket).
@codigo js
async function productoConCache(id) {
  const guardado = await redis.get(`producto:${id}`); ## Busca primero en la caché.
  if (guardado) return JSON.parse(guardado);
  const p = await db.producto.findUnique({ where: { id } }); ## Si no está, consulta la base.
  await redis.set(`producto:${id}`, JSON.stringify(p), { EX: 60 }); ## Guarda 60 segundos.
  return p;
}
await colaCorreos.add("bienvenida", { usuarioId }); ## Encola y responde enseguida.
@guiado
Vas a medir el efecto de una caché.
- Crea una ruta que simule una consulta lenta de 2 segundos.
- Mide el tiempo de tres peticiones seguidas.
- Añade una caché en memoria con caducidad de 30 segundos.
- Repite la medición y explica la diferencia.
@solo
Explica qué pasa con la caché de un producto cuando cambias su precio y cómo lo resolverías.
@proyecto
Añade a tu proyecto una cola para enviar correos de bienvenida y notificaciones en tiempo real cuando un pedido cambia de estado.
@errores
- Cachear sin caducidad ni invalidación :: Muestra datos viejos para siempre.
- Hacer el trabajo lento dentro de la petición :: Muévelo a una cola.
- Usar WebSockets para todo :: Para avisos de un sentido bastan los Server-Sent Events.
@terminos
- cache :: caché :: Copia rápida de datos costosos de obtener.
- message queue :: cola de mensajes :: Lista de trabajos pendientes.
- worker :: trabajador :: Proceso que ejecuta trabajos de la cola.
- WebSocket :: WebSocket :: Conexión bidireccional persistente.
@resumen
- Redis para caché, sesiones y colas.
- Lo lento, a una cola con reintentos.
- WebSockets para tiempo real en dos sentidos.
@recursos
- Redis: Documentación :: https://redis.io/docs/latest/
- MDN: API de WebSocket :: https://developer.mozilla.org/es/docs/Web/API/WebSockets_API
@quiz
? ¿Qué conviene hacer con el envío de un correo tras el registro?
* Ponerlo en una cola
- Hacerlo dentro de la petición
- No enviarlo
~ La respuesta no debe esperar al correo.
? ¿Qué problema tiene una caché sin caducidad?
* Muestra datos viejos
- Es más lenta
- Ocupa menos memoria
~ Hay que invalidar o caducar.
? ¿Qué permite un WebSocket?
* Que el servidor envíe datos sin que el navegador pregunte
- Guardar datos en disco
- Comprimir imágenes
~ La conexión queda abierta en ambos sentidos.

# GraphQL, Bun, pnpm y el ecosistema | 35 | tools-resolver-campos
@objetivos
- Comparar GraphQL con REST
- Conocer los gestores de paquetes y entornos de ejecución alternativos
- Evaluar una herramienta nueva con criterio
@explica
**GraphQL** es una forma de API en la que el cliente escribe una **consulta** con exactamente los campos que necesita, y recibe esa forma. Un solo punto de acceso sirve todos los datos. Ventajas: evita pedir de más o de menos y es cómodo cuando una pantalla combina muchos recursos. Inconvenientes: caché HTTP más difícil, consultas costosas que hay que limitar y más complejidad en el servidor. REST sigue siendo la opción más simple para la mayoría de APIs.

Gestores de paquetes: **npm** viene con Node; **pnpm** ahorra espacio guardando cada versión una sola vez en disco y es estricto con las dependencias; **Yarn** es otra alternativa.

Entornos de ejecución: **Node.js** es el estándar; **Bun** y **Deno** son alternativas rápidas con herramientas integradas (pruebas, empaquetado, TypeScript sin configurar).

Ante cada herramienta nueva, pregúntate: ¿qué problema mío resuelve?, ¿está mantenida?, ¿qué pasa si se abandona?, ¿lo conoce mi equipo? Las herramientas aburridas y probadas suelen ganar en producción.
@sirve
Para entender conversaciones técnicas y no cambiar de herramientas por moda.
@porque
El ecosistema de JavaScript produce herramientas nuevas cada semana; distinguir mejora real de ruido es una habilidad profesional.
@como
Un servidor GraphQL define un **esquema** con tipos y un **resolver** por campo. Al recibir una consulta, recorre los campos pedidos y llama a sus resolvers, combinando el resultado.
@diario
REST es un menú del día con platos fijos; GraphQL es un bufé donde llenas el plato con exactamente lo que quieres, pero alguien debe vigilar que nadie se lleve toda la bandeja.
@codigo graphql
query { ## El cliente pide solo estos campos.
  producto(id: 7) {
    nombre
    precio
    resenas(primeras: 3) { autor texto } ## Datos relacionados en la misma consulta.
  }
}
@guiado
Vas a probar una API GraphQL pública.
- Abre un explorador GraphQL de una API pública de ejemplo.
- Pide una lista con solo dos campos.
- Añade un campo relacionado en la misma consulta.
- Compara cuántas peticiones REST necesitarías para lo mismo.
@solo
Instala pnpm, crea un proyecto e instala las mismas dependencias que con npm; compara el espacio en disco y el tiempo.
@proyecto
Escribe un informe breve evaluando una herramienta nueva para tu proyecto con las preguntas de la lección y una recomendación.
@errores
- Usar GraphQL para una API pequeña y simple :: REST es suficiente.
- No limitar la profundidad de las consultas GraphQL :: Una consulta puede tumbar el servidor.
- Adoptar una herramienta por un artículo :: Evalúala con tu problema real.
@terminos
- GraphQL :: GraphQL :: Lenguaje de consultas para APIs.
- resolver :: resolutor :: Función que obtiene un campo.
- package manager :: gestor de paquetes :: Instala y versiona dependencias.
- runtime :: entorno de ejecución :: Programa que ejecuta tu JavaScript.
@resumen
- GraphQL: el cliente elige los campos; más poder y más complejidad.
- npm, pnpm y Yarn; Node, Bun y Deno.
- Evalúa herramientas por el problema que resuelven.
@recursos
- GraphQL: Aprende :: https://graphql.org/learn/
- pnpm :: https://pnpm.io
@quiz
? ¿Cuál es una ventaja de GraphQL?
* El cliente recibe exactamente los campos que pide
- La caché HTTP es más sencilla
- No necesita servidor
~ Evita pedir de más o de menos.
? ¿Qué hace especial a pnpm?
* Guarda cada versión de un paquete una sola vez en disco
- Solo funciona con Bun
- No usa package.json
~ Ahorra espacio y es estricto.
? ¿Qué pregunta es clave antes de adoptar una herramienta?
* ¿Qué problema mío resuelve?
- ¿Es la más nueva?
- ¿Tiene un logo bonito?
~ Lo aburrido y probado suele ganar en producción.

@examen
? ¿Para qué se usa Redis habitualmente?
* Caché, sesiones y colas
- Diseñar interfaces
- Compilar TypeScript
~ Es una base en memoria muy rápida.
? ¿Qué ventaja tiene una cola de trabajos?
* La API responde enseguida y el trabajo lento se hace después
- Elimina los errores
- Evita usar base de datos
~ Además permite reintentos.
? ¿Qué decide el cliente en GraphQL?
* Qué campos recibe
- El lenguaje del servidor
- El puerto
~ Recibe exactamente lo que pide.

=== ia-aplicada-al-desarrollo
# Llamar a un modelo de lenguaje desde tu aplicación | 50 | ia-similitud-coseno,ia-estimar-tokens
@objetivos
- Explicar qué es un modelo de lenguaje y qué son los tokens
- Llamar a la API de Claude desde el servidor
- Escribir instrucciones claras y manejar errores y costes
@explica
Un **modelo de lenguaje** (LLM) predice texto a partir de un contexto. No «sabe» como una base de datos: genera la continuación más probable, por eso puede equivocarse con seguridad (**alucinaciones**).

El texto se divide en **tokens** (trozos de palabra). El precio, el límite de contexto y la velocidad se miden en tokens. En español, una palabra son aproximadamente 1,5 tokens.

Una llamada a la **API de Claude** envía:
- **system**: instrucciones de rol y reglas («eres un profesor de programación; no des la solución completa»).
- **messages**: la conversación, alternando usuario y asistente.
- **model** y **max_tokens**.

La respuesta puede llegar completa o por partes (**streaming**), que hace que la interfaz se sienta rápida.

Buenas prácticas de **prompt engineering**: ser específico, dar contexto, mostrar ejemplos del formato deseado, separar datos de instrucciones con etiquetas y pedir que diga «no lo sé» cuando falten datos.

La clave de la API vive en el servidor. Pon límites por usuario, maneja errores 429 y 5xx con reintentos y controla el gasto. Los **modelos abiertos** (Gemma, Llama, Qwen) pueden ejecutarse gratis en tu equipo con Ollama, con menos calidad.
@sirve
Para añadir a tus aplicaciones resúmenes, asistentes, clasificación de texto o explicaciones personalizadas.
@porque
Tareas que antes exigían reglas imposibles de escribir (entender una pregunta libre) ahora se resuelven con una llamada a una API.
@como
El modelo procesa todos los tokens del contexto y genera uno nuevo cada vez, añadiéndolo al contexto para generar el siguiente. Por eso las respuestas largas tardan más y cuestan más.
@diario
Un asistente muy leído pero nuevo en tu empresa: si le das instrucciones claras, ejemplos y los documentos necesarios, hace un trabajo excelente; si le preguntas algo que no está en lo que le diste, puede inventar con tono convincente.
@codigo js
import Anthropic from "@anthropic-ai/sdk";
const claude = new Anthropic(); ## Lee ANTHROPIC_API_KEY del entorno del servidor.
const r = await claude.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1024, ## Límite de la respuesta.
  system: "Eres un profesor de programación. Da pistas, no soluciones completas.", ## Reglas.
  messages: [{ role: "user", content: `<codigo>${codigo}</codigo>\n¿Por qué falla?` }], ## Datos separados con etiquetas.
});
console.log(r.content[0].text, r.usage); ## Texto y tokens usados.
@guiado
Vas a probar el efecto de las instrucciones.
- Abre el Profesor IA de esta academia.
- Pide «explícame los closures» y guarda la respuesta.
- Pide lo mismo añadiendo «para alguien que solo sabe variables y funciones, con un ejemplo de la vida diaria, en 100 palabras».
- Compara ambas respuestas.
@solo
Escribe las instrucciones de sistema para un asistente que clasifique correos de clientes en cuatro categorías y devuelva solo JSON.
@proyecto
Añade a tu proyecto una función que resuma texto con un modelo de lenguaje, con streaming, límite diario por usuario y manejo de errores.
@errores
- Poner la clave de la API en el frontend :: Llama desde el servidor.
- Confiar ciegamente en la respuesta :: Verifica datos importantes y muestra fuentes.
- Mezclar instrucciones y datos del usuario :: Sepáralos con etiquetas.
@terminos
- large language model :: modelo de lenguaje grande :: Modelo que genera texto a partir de un contexto.
- token :: token :: Unidad de texto que procesa el modelo.
- hallucination :: alucinación :: Respuesta inventada con apariencia de verdad.
- system prompt :: instrucciones de sistema :: Reglas y rol del modelo.
@resumen
- Un LLM predice texto; puede equivocarse con seguridad.
- Tokens: miden precio, contexto y velocidad.
- Instrucciones claras, datos separados y clave en el servidor.
@recursos
- Anthropic: Documentación de la API :: https://docs.claude.com
- Anthropic: Ingeniería de prompts :: https://docs.claude.com/es/docs/build-with-claude/prompt-engineering/overview
@quiz
? ¿Qué es una alucinación de un modelo de lenguaje?
* Una respuesta inventada que parece verdadera
- Un error de conexión
- Una respuesta lenta
~ Por eso se verifican los datos importantes.
? ¿En qué se mide el coste de una llamada?
* En tokens
- En segundos
- En número de usuarios
~ Se cuentan los de entrada y los de salida.
? ¿Dónde va la clave de la API de Claude?
* En el servidor
- En el JavaScript del navegador
- En la URL
~ En el navegador cualquiera la copiaría.

# RAG, embeddings, agentes y MCP | 50 | ia-trocear-documento,ia-recuperar-fragmentos
@objetivos
- Explicar cómo funcionan los embeddings y la búsqueda semántica
- Construir un flujo RAG que responda con tus documentos
- Entender qué son los agentes, las herramientas y MCP
@explica
Un modelo no conoce tus documentos privados ni lo ocurrido después de su entrenamiento. **RAG** (*Retrieval-Augmented Generation*) lo resuelve en tres pasos:
1. **Trocear** tus documentos en fragmentos de unos cientos de palabras, con algo de solapamiento.
2. **Recuperar** los fragmentos más relevantes para la pregunta.
3. **Generar** la respuesta pasando esos fragmentos en el contexto, con la instrucción de responder solo con ellos y citar la fuente.

Para recuperar por significado se usan **embeddings**: vectores de números que representan el sentido de un texto. Textos parecidos tienen vectores cercanos, y la cercanía se mide con la **similitud coseno**. Se guardan en una base vectorial o en PostgreSQL con la extensión **pgvector**.

Un **agente** es un modelo que, en un bucle, decide usar **herramientas** (buscar, consultar una base de datos, ejecutar código) y continúa con los resultados hasta terminar la tarea. Tú defines las herramientas con un nombre, una descripción y un esquema de parámetros; tu código las ejecuta.

**MCP** (*Model Context Protocol*) es un estándar abierto para conectar modelos con herramientas y datos: un servidor MCP se escribe una vez y lo pueden usar distintos asistentes.

Toda herramienta de un agente es una puerta: limita sus permisos y pide confirmación para acciones irreversibles.
@sirve
Para crear asistentes que respondan con la documentación de tu empresa y automaticen tareas de varios pasos.
@porque
Reentrenar un modelo con tus datos es caro y lento; darle los fragmentos relevantes en cada pregunta es barato y siempre está actualizado.
@como
Un modelo de embeddings convierte cada fragmento en un vector de cientos de dimensiones. Al preguntar, se convierte la pregunta en vector y se buscan los fragmentos con mayor similitud coseno.
@diario
Un examen a libro abierto: no memorizas todo (entrenamiento), buscas en el índice las páginas relevantes (recuperar) y respondes con ellas delante (generar), citando la página.
@codigo js
function similitud(a, b) { ## Similitud coseno entre dos vectores.
  let punto = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { punto += a[i] * b[i]; na += a[i] ** 2; nb += b[i] ** 2; }
  return punto / (Math.sqrt(na) * Math.sqrt(nb)); ## 1 = mismo sentido, 0 = sin relación.
}
const mejores = fragmentos.map((f) => ({ ...f, s: similitud(f.vector, vectorPregunta) })) ## Puntúa cada fragmento.
  .sort((x, y) => y.s - x.s).slice(0, 4); ## Se queda con los cuatro más relevantes.
@guiado
Vas a diseñar un RAG sobre papel.
- Elige un documento largo, como el reglamento de tu trabajo o estudios.
- Divídelo en fragmentos de un párrafo con un título cada uno.
- Escribe tres preguntas y marca qué fragmentos responden cada una.
- Redacta la instrucción para que el modelo responda solo con esos fragmentos y cite el título.
@solo
Diseña las herramientas (nombre, descripción y parámetros) de un agente que gestione las reservas de un restaurante, y decide cuáles necesitan confirmación humana.
@proyecto
Un asistente que responda preguntas sobre la documentación de tu proyecto usando RAG con pgvector, citando el archivo de origen.
@errores
- Fragmentos demasiado grandes :: Recuperas ruido; usa fragmentos de unos cientos de palabras.
- No pedir que cite fuentes :: Las citas permiten verificar.
- Dar a un agente permisos totales :: Limita las herramientas y confirma lo irreversible.
@terminos
- retrieval-augmented generation :: generación aumentada por recuperación :: Responder con documentos recuperados.
- embedding :: vector semántico :: Representación numérica del significado.
- agent :: agente :: Modelo que usa herramientas en un bucle.
- Model Context Protocol :: protocolo de contexto de modelos :: Estándar para conectar modelos con herramientas.
@resumen
- RAG: trocear, recuperar y generar con citas.
- Embeddings y similitud coseno para buscar por significado.
- Agentes con herramientas limitadas; MCP como estándar.
@recursos
- Anthropic: Uso de herramientas :: https://docs.claude.com/es/docs/agents-and-tools/tool-use/overview
- Model Context Protocol :: https://modelcontextprotocol.io
@quiz
? ¿Qué hace el paso de recuperación en RAG?
* Busca los fragmentos más relevantes para la pregunta
- Reentrena el modelo
- Borra los documentos viejos
~ Esos fragmentos van en el contexto.
? Dos textos con significado parecido tienen embeddings…
* Cercanos, con similitud coseno alta
- Idénticos
- Opuestos
~ La cercanía mide el parecido de sentido.
? ¿Qué acciones de un agente deben pedir confirmación?
* Las irreversibles, como borrar o pagar
- Ninguna
- Solo las de lectura
~ Limitar permisos reduce el daño de un error.

@examen
? ¿Qué son los tokens de un modelo de lenguaje?
* Trozos de texto con los que se mide contexto y coste
- Contraseñas de la API
- Usuarios activos
~ Se cuentan los de entrada y salida.
? ¿Qué mide la similitud coseno entre embeddings?
* Cuánto se parecen dos textos en significado
- La longitud del texto
- El número de errores
~ Cercano a 1 es muy parecido.
? ¿Qué hace RAG?
* Recupera fragmentos relevantes y responde con ellos
- Reentrena el modelo
- Borra los documentos
~ Responde con tus datos sin reentrenar.
