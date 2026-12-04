import { exercises } from './short.ts';

// Ejercicios de las etapas avanzadas. Practican en JavaScript la lógica de cada herramienta;
// la herramienta en sí se practica en los proyectos.

// ───────────────────────── Bases de datos y ORM
const { x: O, list: o } = exercises('orm', 'mysql-mongodb-y-orm', 'Bases de datos y ORM', ['SQL', 'Objetos de JavaScript']);
O('Construir consulta', 'ORM', 'i', 'Generar SQL parametrizado como un ORM', '`donde(filtro)` recibe un objeto como `{ciudad: "Lima", activo: true}` y devuelve `{ text: "WHERE ciudad = $1 AND activo = $2", values: ["Lima", true] }`. Con un objeto vacío devuelve `{ text: "", values: [] }`.',
  'function donde(f) { const ks = Object.keys(f); return { text: ks.length ? "WHERE " + ks.map((k, i) => `${k} = $${i + 1}`).join(" AND ") : "", values: ks.map((k) => f[k]) }; }',
  [['donde({ciudad:"Lima"})', { text: 'WHERE ciudad = $1', values: ['Lima'] }], ['donde({ciudad:"Lima",activo:true})', { text: 'WHERE ciudad = $1 AND activo = $2', values: ['Lima', true] }], ['donde({})', { text: '', values: [] }]],
  ['Object.keys te da los campos en orden.', 'El número del parámetro es la posición más uno.'], 'Así construyen los ORM sus consultas: el texto con marcadores y los valores aparte, nunca pegados.');
O('Orden de migraciones', 'Migrations', 'i', 'Saber qué migraciones faltan', '`pendientes(todas, aplicadas)` devuelve, ordenadas por nombre, las migraciones de `todas` que no están en `aplicadas`. Los nombres empiezan por un número de secuencia.',
  'function pendientes(todas, aplicadas) { const hechas = new Set(aplicadas); return [...todas].sort().filter((m) => !hechas.has(m)); }',
  [['pendientes(["002_b","001_a","003_c"],["001_a"])', ['002_b', '003_c']], ['pendientes(["001_a"],["001_a"])', []], ['pendientes([],[])', []]],
  ['Ordena una copia para no modificar la original.', 'Un Set hace rápida la comprobación.'], 'Las herramientas de migración guardan cuáles se aplicaron y ejecutan el resto en orden.');
O('Agrupar documentos', 'Agregaciones', 'v', 'Imitar la etapa $group de MongoDB', '`agrupar(docs, campo, suma)` devuelve `[{ _id, total }]`: un elemento por cada valor distinto de `campo`, en el orden en que aparece por primera vez, con la suma de `suma`.',
  'function agrupar(docs, campo, suma) { const m = new Map(); for (const d of docs) m.set(d[campo], (m.get(d[campo]) ?? 0) + d[suma]); return [...m].map(([_id, total]) => ({ _id, total })); }',
  [['agrupar([{c:"a",t:5},{c:"b",t:2},{c:"a",t:1}],"c","t")', [{ _id: 'a', total: 6 }, { _id: 'b', total: 2 }]], ['agrupar([],"c","t")', []], ['agrupar([{c:1,t:3}],"c","t")', [{ _id: 1, total: 3 }]]],
  ['Un Map conserva el orden de inserción.', 'Suma al valor anterior o a 0.'], 'Es lo que hace `{ $group: { _id: "$c", total: { $sum: "$t" } } }`.');
O('Elegir base de datos', 'Bases de datos', 'b', 'Aplicar el criterio de elección', '`elegirBase(r)` recibe `{ transacciones, formaVariable }` y devuelve `"relacional"` si se necesitan transacciones o la forma de los datos es fija; si no, `"documentos"`.',
  'function elegirBase(r) { return r.transacciones || !r.formaVariable ? "relacional" : "documentos"; }',
  [['elegirBase({transacciones:true,formaVariable:true})', 'relacional'], ['elegirBase({transacciones:false,formaVariable:true})', 'documentos'], ['elegirBase({transacciones:false,formaVariable:false})', 'relacional']],
  ['La consistencia manda.', 'Usa || y el operador ternario.'], 'La base relacional es la opción por defecto; los documentos, cuando la forma varía.');

// ───────────────────────── Diseño de APIs e integraciones
const { x: A, list: a } = exercises('api', 'diseno-de-apis', 'APIs', ['HTTP', 'JSON']);
A('Validar contrato', 'OpenAPI', 'i', 'Comprobar una respuesta contra su esquema', '`cumple(obj, esquema)`: el esquema es `{ campo: "string" | "number" | "boolean" }`. Devuelve true si todos los campos del esquema existen en obj con ese tipo. Los campos de más están permitidos.',
  'function cumple(o, e) { return Object.entries(e).every(([k, t]) => typeof o[k] === t); }',
  [['cumple({id:1,nombre:"a"},{id:"number",nombre:"string"})', true], ['cumple({id:"1"},{id:"number"})', false], ['cumple({id:1},{id:"number",nombre:"string"})', false], ['cumple({id:1,extra:true},{id:"number"})', true]],
  ['Recorre el esquema, no el objeto.', 'typeof devuelve el tipo como texto.'], 'Las pruebas de contrato detectan que la API dejó de cumplir lo documentado.');
A('Versión compatible', 'Versionado', 'b', 'Detectar cambios incompatibles', '`esCompatible(antes, despues)` recibe los nombres de campos de una respuesta en dos versiones. Es compatible si todos los campos de antes siguen existiendo.',
  'function esCompatible(a, d) { return a.every((c) => d.includes(c)); }',
  [['esCompatible(["id","nombre"],["id","nombre","precio"])', true], ['esCompatible(["id","nombre"],["id","titulo"])', false], ['esCompatible([],["id"])', true]],
  ['Añadir no rompe; quitar sí.', 'every e includes.'], 'Renombrar o quitar un campo exige una versión nueva.');
const { x: N, list: n } = exercises('integ', 'integraciones', 'Integraciones', ['APIs', 'Asincronía']);
N('Reintentos con espera', 'APIs externas', 'i', 'Calcular una espera exponencial', '`esperas(n, base)` devuelve las n esperas en milisegundos entre reintentos: base, base × 2, base × 4…',
  'function esperas(n, base) { return Array.from({ length: n }, (_, i) => base * 2 ** i); }',
  [['esperas(3,500)', [500, 1000, 2000]], ['esperas(0,500)', []], ['esperas(1,100)', [100]]],
  ['Array.from con length crea n elementos.', '2 ** i es 2 elevado a i.'], 'Esperar cada vez más da tiempo al servicio a recuperarse.');
N('Firma de webhook', 'Webhooks', 'v', 'Comparar firmas sin filtrar información', '`compararSeguro(a, b)` devuelve si dos textos son iguales recorriendo siempre todos los caracteres, sin salir al primer distinto. Si las longitudes difieren devuelve false.',
  'function compararSeguro(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }',
  [['compararSeguro("abc","abc")', true], ['compararSeguro("abc","abd")', false], ['compararSeguro("ab","abc")', false], ['compararSeguro("","")', true]],
  ['^ da 0 si los códigos son iguales.', 'Acumula con |= y compara al final.'], 'Una comparación que se detiene antes revela, por el tiempo, cuántos caracteres acertó un atacante.');

// ───────────────────────── Git
const { x: G, list: g } = exercises('git', 'control-de-versiones', 'Git', ['Commits y ramas']);
G('Deshacer sin perder', 'Git', 'b', 'Elegir el comando para deshacer', '`comoDeshacer(c)` recibe `{ conCommit, publicado }` y devuelve `"restore"` si el cambio no tiene commit, `"revert"` si el commit ya se publicó y `"reset"` si solo está en local.',
  'function comoDeshacer(c) { if (!c.conCommit) return "restore"; return c.publicado ? "revert" : "reset"; }',
  [['comoDeshacer({conCommit:false,publicado:false})', 'restore'], ['comoDeshacer({conCommit:true,publicado:true})', 'revert'], ['comoDeshacer({conCommit:true,publicado:false})', 'reset']],
  ['Primero mira si hay commit.', 'Lo publicado no se reescribe.'], 'revert crea un commit nuevo; reset reescribe la historia local.');
const { x: G2, list: g2 } = exercises('git', 'trabajo-en-equipo', 'Git', ['Pull requests']);
G2('Revisar cambio', 'Revisión de código', 'i', 'Clasificar el tamaño de un pull request', '`tamanoPR(cambios)`: cada cambio es `{ archivo, lineas }`. Devuelve `"pequeño"` si suman como mucho 200 líneas en 10 archivos o menos, `"mediano"` hasta 600 líneas y `"grande"` en otro caso.',
  'function tamanoPR(cs) { const t = cs.reduce((s, c) => s + c.lineas, 0); if (t <= 200 && cs.length <= 10) return "pequeño"; return t <= 600 ? "mediano" : "grande"; }',
  [['tamanoPR([{archivo:"a",lineas:50}])', 'pequeño'], ['tamanoPR([{archivo:"a",lineas:300}])', 'mediano'], ['tamanoPR([{archivo:"a",lineas:700}])', 'grande'], ['tamanoPR([])', 'pequeño']],
  ['Suma las líneas con reduce.', 'Comprueba de menor a mayor.'], 'Los PR pequeños se revisan mejor y se fusionan antes.');

// ───────────────────────── Pruebas y calidad
const { x: T, list: t } = exercises('test', 'pruebas-automatizadas', 'Testing', ['Funciones']);
T('Caso límite', 'Unit Testing', 'i', 'Manejar la lista vacía', '`promedio(notas)` devuelve el promedio, pero con una lista vacía devuelve NaN. Corrígela para que lance un Error con el mensaje "La lista está vacía".',
  'function promedio(ns) { if (!ns.length) throw new Error("La lista está vacía"); return ns.reduce((s, n) => s + n, 0) / ns.length; }',
  [['promedio([7,8,9])', 8], ['promedio([5])', 5], ['promedio([])', Error]],
  ['¿Cuánto es 0 / 0?', 'Comprueba la longitud antes de dividir.'], 'Los casos límite son donde más fallan los programas.', 'function promedio(ns) {\n  return ns.reduce((s, n) => s + n, 0) / ns.length;\n}');
const { x: Q, list: q } = exercises('calidad', 'calidad', 'Calidad', ['Depuración']);
Q('Buscar el commit culpable', 'Debugging', 'v', 'Hacer una búsqueda binaria como git bisect', '`primerFallo(versiones, falla)` recibe versiones ordenadas y una función que dice si una versión falla. A partir de la primera que falla, todas fallan. Devuelve la primera que falla o null, haciendo una búsqueda binaria.',
  'function primerFallo(vs, falla) { let lo = 0, hi = vs.length; while (lo < hi) { const m = (lo + hi) >> 1; if (falla(vs[m])) hi = m; else lo = m + 1; } return lo < vs.length ? vs[lo] : null; }',
  [['primerFallo([1,2,3,4,5],(v)=>v>=4)', 4], ['primerFallo([1,2,3],(v)=>v>=1)', 1], ['primerFallo([1,2,3],()=>false)', null], ['primerFallo([],()=>true)', null]],
  ['Mira el elemento del medio.', 'Si falla, el culpable está a la izquierda o es él.'], 'Con 1000 commits, la búsqueda binaria encuentra el culpable en unas 10 pruebas.');

// ───────────────────────── Linux, contenedores y nube
const { x: L, list: l } = exercises('devops', 'linux-y-servidores', 'DevOps', ['Terminal']);
L('Ruta absoluta', 'Linux', 'v', 'Resolver rutas como cd', '`resolver(actual, destino)` devuelve la ruta absoluta resultante de hacer `cd destino` desde `actual`. Si destino empieza por "/", es absoluta. ".." sube un nivel (nunca por encima de "/") y "." no cambia nada.',
  'function resolver(actual, destino) { const partes = destino.startsWith("/") ? [] : actual.split("/").filter(Boolean); for (const p of destino.split("/")) { if (p === "..") partes.pop(); else if (p && p !== ".") partes.push(p); } return "/" + partes.join("/"); }',
  [['resolver("/home/ana","proyectos")', '/home/ana/proyectos'], ['resolver("/home/ana","../luis")', '/home/luis'], ['resolver("/home/ana","/etc/nginx")', '/etc/nginx'], ['resolver("/","..")', '/'], ['resolver("/var/log","./nginx/")', '/var/log/nginx']],
  ['Trabaja con un arreglo de partes.', 'pop sube; push entra.'], 'Así interpreta la terminal cada ruta relativa.');
L('Registro DNS', 'DNS', 'i', 'Seguir alias hasta una dirección', '`resolverDns(registros, nombre)`: cada registro es `{ tipo: "A" | "CNAME", nombre, valor }`. Sigue los CNAME hasta un registro A y devuelve su IP. Si no existe o hay más de 10 saltos, devuelve null.',
  'function resolverDns(rs, nombre) { for (let i = 0; i < 10; i++) { const r = rs.find((x) => x.nombre === nombre); if (!r) return null; if (r.tipo === "A") return r.valor; nombre = r.valor; } return null; }',
  [['resolverDns([{tipo:"A",nombre:"a.com",valor:"1.2.3.4"}],"a.com")', '1.2.3.4'], ['resolverDns([{tipo:"CNAME",nombre:"www.a.com",valor:"a.com"},{tipo:"A",nombre:"a.com",valor:"1.2.3.4"}],"www.a.com")', '1.2.3.4'], ['resolverDns([],"x.com")', null], ['resolverDns([{tipo:"CNAME",nombre:"a",valor:"b"},{tipo:"CNAME",nombre:"b",valor:"a"}],"a")', null]],
  ['Un CNAME cambia el nombre que buscas.', 'Limita los saltos para no entrar en un bucle.'], 'Los resolutores DNS también limitan las cadenas de alias.');
const { x: D, list: d } = exercises('devops', 'contenedores-y-ci-cd', 'DevOps', ['Linux y servidores']);
D('Capas en caché', 'Docker', 'i', 'Entender la caché de capas', '`capasReutilizadas(antes, despues)` recibe las instrucciones de dos Dockerfile. Docker reutiliza las capas iguales desde el principio hasta la primera diferencia. Devuelve cuántas reutiliza.',
  'function capasReutilizadas(a, d) { let i = 0; while (i < a.length && i < d.length && a[i] === d[i]) i++; return i; }',
  [['capasReutilizadas(["FROM node","COPY package.json","RUN npm ci","COPY ."],["FROM node","COPY package.json","RUN npm ci","COPY . v2"])', 3], ['capasReutilizadas(["FROM node","COPY ."],["FROM node:24","COPY ."])', 0], ['capasReutilizadas([],[])', 0]],
  ['Avanza mientras sean iguales.', 'Para en la primera diferencia.'], 'Por eso las instrucciones que cambian poco van primero.');
D('Condición del pipeline', 'CI/CD', 'b', 'Decidir cuándo desplegar', '`debeDesplegar(ev)` recibe `{ rama, pruebasOk, esPR }` y devuelve true solo si es la rama main, las pruebas pasaron y no es un pull request.',
  'function debeDesplegar(ev) { return ev.rama === "main" && ev.pruebasOk && !ev.esPR; }',
  [['debeDesplegar({rama:"main",pruebasOk:true,esPR:false})', true], ['debeDesplegar({rama:"main",pruebasOk:false,esPR:false})', false], ['debeDesplegar({rama:"login",pruebasOk:true,esPR:true})', false]],
  ['Todas las condiciones a la vez: &&.', 'Niega esPR.'], 'Es lo que expresan needs e if en un workflow.');
const { x: U, list: u } = exercises('nube', 'nube', 'Nube', ['Despliegue']);
U('Elegir plataforma', 'Despliegue', 'p', 'Asignar cada pieza a su plataforma', '`plataforma(tipo)` devuelve `"hosting estático"` para "estatico", `"PaaS"` para "api", `"base gestionada"` para "bd" y `"revisar"` para cualquier otro.',
  'function plataforma(tipo) { return { estatico: "hosting estático", api: "PaaS", bd: "base gestionada" }[tipo] ?? "revisar"; }',
  [['plataforma("estatico")', 'hosting estático'], ['plataforma("api")', 'PaaS'], ['plataforma("bd")', 'base gestionada'], ['plataforma("cola")', 'revisar']],
  ['Un objeto puede servir de tabla.', '?? da un valor por defecto.'], 'Cada pieza tiene una plataforma natural.');
U('Ventana de alertas', 'Monitoreo', 'i', 'Alertar por problemas sostenidos', '`alerta(muestras, umbral, minimo)` recibe la tasa de errores por minuto. Devuelve true si hay al menos `minimo` minutos seguidos por encima del umbral.',
  'function alerta(ms, umbral, minimo) { let seguidas = 0; for (const m of ms) { seguidas = m > umbral ? seguidas + 1 : 0; if (seguidas >= minimo) return true; } return false; }',
  [['alerta([1,9,9,9,1],5,3)', true], ['alerta([9,1,9,1,9],5,2)', false], ['alerta([],5,1)', false]],
  ['Cuenta los minutos seguidos.', 'Vuelve a 0 cuando baja.'], 'Un pico aislado no despierta a nadie; un problema sostenido sí.');
U('Retención de copias', 'Backups', 'i', 'Borrar copias antiguas', '`aBorrar(fechas, hoy, dias)` recibe fechas "AAAA-MM-DD" y devuelve, ordenadas, las que tienen más de `dias` días respecto a `hoy`.',
  'function aBorrar(fs, hoy, dias) { const limite = Date.parse(hoy) - dias * 864e5; return fs.filter((f) => Date.parse(f) < limite).sort(); }',
  [['aBorrar(["2026-11-01","2026-11-20","2026-11-30"],"2026-12-01",14)', ['2026-11-01']], ['aBorrar([],"2026-12-01",7)', []], ['aBorrar(["2026-11-24"],"2026-12-01",7)', []]],
  ['Date.parse da milisegundos.', 'Un día son 864e5 ms.'], 'La retención limita el gasto sin perder las copias recientes.');

// ───────────────────────── Seguridad
const { x: S, list: s } = exercises('seg', 'ataques-y-defensas', 'Seguridad', ['Backend']);
S('Escapar salida', 'XSS', 'i', 'Escapar texto para HTML', '`escapar(s)` sustituye & < > " y \' por &amp; &lt; &gt; &quot; y &#39;.',
  `function escapar(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }`,
  [['escapar("<b>")', '&lt;b&gt;'], ['escapar("a & b")', 'a &amp; b'], ['escapar("hola")', 'hola'], ['escapar(String.fromCharCode(39))', '&#39;']],
  ['replace con una expresión regular global.', 'Un objeto relaciona cada carácter con su entidad.'], 'Escapado, el texto se muestra como texto y nunca se ejecuta.');
S('Origen confiable', 'CSRF', 'i', 'Comprobar el origen de una petición', '`origenPermitido(metodo, origen, lista)`: GET, HEAD y OPTIONS siempre se permiten; los demás métodos, solo si el origen está en la lista.',
  'function origenPermitido(metodo, origen, lista) { return ["GET", "HEAD", "OPTIONS"].includes(metodo) || lista.includes(origen); }',
  [['origenPermitido("POST","https://miapp.com",["https://miapp.com"])', true], ['origenPermitido("POST","https://malo.com",["https://miapp.com"])', false], ['origenPermitido("GET","https://malo.com",[])', true], ['origenPermitido("DELETE",undefined,["https://miapp.com"])', false]],
  ['Los métodos que no modifican pasan.', 'includes en la lista.'], 'Comprobar Origin frena peticiones forjadas desde otros sitios.');
const { x: S2, list: s2 } = exercises('seg', 'datos-y-secretos', 'Seguridad', ['Ataques y defensas']);
S2('Detectar secreto', 'Secretos', 'v', 'Encontrar claves antes de publicarlas', '`pareceSecreto(linea)` devuelve true si la línea contiene una clave tipo `sk-` seguida de 20 o más letras, números, guiones o guiones bajos; una clave de AWS (`AKIA` y 16 mayúsculas o números) o el inicio de una clave privada (`-----BEGIN ... PRIVATE KEY-----`).',
  'function pareceSecreto(l) { return /sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(l); }',
  [['pareceSecreto("CLAVE=sk-abcdefghijklmnopqrstuvwx")', true], ['pareceSecreto("const x = 5")', false], ['pareceSecreto("AKIAABCDEFGHIJKLMNOP")', true], ['pareceSecreto("-----BEGIN RSA PRIVATE KEY-----")', true], ['pareceSecreto("sk-corta")', false]],
  ['Combina alternativas con |.', '{20,} significa 20 o más.'], 'Así trabajan los escáneres de secretos antes de cada push.');
S2('Versión vulnerable', 'Dependencias', 'i', 'Comparar versiones semánticas', '`esVulnerable(version, corregidaEn)` devuelve true si `version` es anterior a `corregidaEn`. Compara mayor, menor y parche como números.',
  'function esVulnerable(v, c) { const a = v.split(".").map(Number), b = c.split(".").map(Number); for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; }',
  [['esVulnerable("1.2.3","1.2.4")', true], ['esVulnerable("1.10.0","1.9.0")', false], ['esVulnerable("2.0.0","2.0.0")', false], ['esVulnerable("0.9.9","1.0.0")', true]],
  ['Compara números, no textos: "10" < "9" como texto.', 'El primer número distinto decide.'], 'npm audit hace esta comparación con cada dependencia.');

// ───────────────────────── Otros lenguajes y herramientas
const { x: P, list: p } = exercises('lang', 'otros-lenguajes-y-frameworks', 'Otros lenguajes', ['JavaScript']);
P('Traducir a Python', 'Python', 'b', 'Reconocer una comprensión de listas', 'En Python se escribe `[x * 2 for x in nums if x > 0]`. Escribe `dobleDePositivos(nums)` en JavaScript que haga lo mismo.',
  'function dobleDePositivos(nums) { return nums.filter((x) => x > 0).map((x) => x * 2); }',
  [['dobleDePositivos([1,-2,3])', [2, 6]], ['dobleDePositivos([])', []], ['dobleDePositivos([-1,0])', []]],
  ['El if de Python es un filter.', 'La expresión del principio es un map.'], 'Los conceptos son los mismos; cambia la sintaxis.');
P('Tipado estático', 'Tipos', 'i', 'Comprobar tipos como un compilador', '`revisarTipos(valores, tipos)` devuelve los índices donde `typeof valores[i]` no coincide con `tipos[i]`.',
  'function revisarTipos(vs, ts) { return vs.flatMap((v, i) => (typeof v === ts[i] ? [] : [i])); }',
  [['revisarTipos([1,"a",true],["number","string","boolean"])', []], ['revisarTipos([1,2],["number","string"])', [1]], ['revisarTipos(["1"],["number"])', [0]]],
  ['Recorre con el índice.', 'flatMap permite devolver cero o un elemento.'], 'Un lenguaje estático hace esta comprobación antes de ejecutar.');
P('Elegir framework', 'Frameworks', 'b', 'Elegir según el proyecto', '`sugerir(n)` recibe `{ seo, lenguaje }`. Con lenguaje "js" devuelve "Next.js" si necesita SEO y "React con Vite" si no. Para "python", "php" y "java" devuelve "Django", "Laravel" y "Spring Boot".',
  'function sugerir(n) { if (n.lenguaje === "js") return n.seo ? "Next.js" : "React con Vite"; return { python: "Django", php: "Laravel", java: "Spring Boot" }[n.lenguaje]; }',
  [['sugerir({seo:true,lenguaje:"js"})', 'Next.js'], ['sugerir({seo:false,lenguaje:"js"})', 'React con Vite'], ['sugerir({seo:false,lenguaje:"python"})', 'Django'], ['sugerir({seo:true,lenguaje:"java"})', 'Spring Boot']],
  ['Trata primero el caso de JavaScript.', 'Un objeto relaciona lenguaje y framework.'], 'El proyecto y el equipo deciden el framework.');
const { x: H, list: hh } = exercises('tools', 'herramientas-modernas', 'Herramientas modernas', ['JavaScript', 'APIs']);
H('Caché con caducidad', 'Redis', 'v', 'Guardar valores que caducan', '`crearCache()` devuelve `{ set(clave, valor, ttl, ahora), get(clave, ahora) }`. get devuelve el valor si existe y `ahora` es menor que el momento de guardado más ttl; si no, devuelve null.',
  'function crearCache() { const m = new Map(); return { set(k, v, ttl, ahora) { m.set(k, { v, hasta: ahora + ttl }); }, get(k, ahora) { const e = m.get(k); if (!e || ahora >= e.hasta) { m.delete(k); return null; } return e.v; } }; }',
  [['(() => { const c = crearCache(); c.set("a", 1, 60, 0); return [c.get("a", 30), c.get("a", 60), c.get("b", 0)]; })()', [1, null, null]], ['(() => { const c = crearCache(); c.set("a", 1, 10, 0); c.set("a", 2, 10, 5); return c.get("a", 12); })()', 2]],
  ['Guarda el valor y cuándo caduca.', 'Compara al leer.'], 'Redis hace lo mismo con la opción EX.');
H('Cola de trabajos', 'Colas', 'i', 'Separar trabajos hechos y fallidos', '`procesar(trabajos, maxIntentos)`: cada trabajo es `{ id, fallos }`, las veces que falla antes de funcionar. Termina bien si fallos es menor que maxIntentos. Devuelve `{ hechos, fallidos }` con los ids.',
  'function procesar(ts, max) { const r = { hechos: [], fallidos: [] }; for (const t of ts) (t.fallos < max ? r.hechos : r.fallidos).push(t.id); return r; }',
  [['procesar([{id:1,fallos:0},{id:2,fallos:5},{id:3,fallos:2}],3)', { hechos: [1, 3], fallidos: [2] }], ['procesar([],3)', { hechos: [], fallidos: [] }]],
  ['Compara fallos con el máximo.', 'Elige el arreglo y haz push.'], 'Los trabajos que agotan los intentos van a una cola de fallidos para revisarlos.');
H('Resolver campos', 'GraphQL', 'v', 'Seleccionar campos como GraphQL', '`seleccionar(obj, campos)`: campos es un objeto como `{ nombre: true, autor: { nombre: true } }`. Devuelve solo esos campos, también dentro de los objetos anidados.',
  'function seleccionar(o, c) { const r = {}; for (const k in c) r[k] = c[k] === true ? o[k] : seleccionar(o[k], c[k]); return r; }',
  [['seleccionar({id:1,nombre:"R",autor:{nombre:"C",pais:"AR"}},{nombre:true,autor:{nombre:true}})', { nombre: 'R', autor: { nombre: 'C' } }], ['seleccionar({a:1},{})', {}]],
  ['Recorre los campos pedidos.', 'Si el valor es un objeto, llama de nuevo a la función.'], 'Cada campo de una consulta GraphQL se resuelve así, de forma recursiva.');

// ───────────────────────── IA
const { x: I, list: ii } = exercises('ia', 'ia-aplicada-al-desarrollo', 'IA', ['JavaScript', 'APIs']);
I('Estimar tokens', 'APIs de IA', 'b', 'Estimar el coste de un texto', '`estimarTokens(texto)` cuenta las palabras (separadas por espacios) y devuelve palabras × 1,5 redondeado hacia arriba.',
  'function estimarTokens(t) { const palabras = t.trim().split(/\\s+/).filter(Boolean).length; return Math.ceil(palabras * 1.5); }',
  [['estimarTokens("hola mundo")', 3], ['estimarTokens("")', 0], ['estimarTokens("uno dos tres")', 5], ['estimarTokens("  muchos   espacios  ")', 3]],
  ['split con /\\s+/ separa por espacios.', 'Math.ceil redondea hacia arriba.'], 'Es una aproximación: el número real lo da la API de cada modelo.');
I('Recuperar fragmentos', 'RAG', 'i', 'Elegir los fragmentos más relevantes', '`recuperar(fragmentos, k)`: cada fragmento es `{ id, s }` con su similitud. Devuelve los ids de los k con mayor similitud, de mayor a menor.',
  'function recuperar(fs, k) { return [...fs].sort((a, b) => b.s - a.s).slice(0, k).map((f) => f.id); }',
  [['recuperar([{id:"a",s:0.2},{id:"b",s:0.9},{id:"c",s:0.5}],2)', ['b', 'c']], ['recuperar([],3)', []], ['recuperar([{id:"a",s:1}],5)', ['a']]],
  ['Ordena una copia de mayor a menor.', 'slice toma los k primeros.'], 'Es el paso de recuperación de un RAG.');

export const avanzado = [...o, ...a, ...n, ...g, ...g2, ...t, ...q, ...l, ...d, ...u, ...s, ...s2, ...p, ...hh, ...ii];
