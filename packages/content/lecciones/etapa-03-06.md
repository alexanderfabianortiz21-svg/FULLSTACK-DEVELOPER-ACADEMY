=== documentos-y-texto
# HTML: la estructura de una página | 35 | html-documento-completo,html-primer-encabezado,html-jerarquia-de-titulos
@objetivos
- Escribir un documento válido
- Usar encabezados, enlaces, imágenes y listas
@explica
**HTML** describe el significado del contenido. Una **etiqueta** como `<p>` marca dónde empieza un elemento y `</p>` dónde termina. Los **atributos** añaden datos: `<a href="...">`.

Estructura: `doctype`, `html`, `head` (información) y `body` (contenido visible).

`h1`–`h6` forman la jerarquía, `p` párrafos, `a` enlaces, `img` imágenes con `alt`, `ul`/`ol` listas.
@sirve
Es la base de toda página, la lean personas, buscadores o lectores de pantalla.
@porque
Hacía falta un formato común para enlazar documentos entre computadoras distintas.
@como
El navegador lee el texto y construye un árbol llamado **DOM**; cada elemento es un nodo con padre e hijos.
@diario
Un periódico: titular, subtítulos, párrafos y fotos con pie.
@codigo html
<!doctype html> ## Indica que es HTML moderno.
<html lang="es"> ## Raíz; declara el idioma.
<head><title>Mi página</title></head> ## Información; title aparece en la pestaña.
<body> ## Contenido visible.
  <h1>Hola</h1> ## Título principal.
  <p>Aprendo <strong>HTML</strong>.</p> ## Párrafo con texto importante.
  <a href="https://developer.mozilla.org">Consultar MDN</a> ## Enlace.
</body>
</html>
@guiado
Crea index.html y ábrelo en el navegador.
- Copia la estructura.
- Cambia el título.
- Agrega una lista de tres gustos.
- Inspecciona con F12 el árbol.
@solo
Crea una página sobre tu ciudad con dos secciones, una imagen y un enlace.
@proyecto
Tu página personal: presentación, intereses y contacto.
@errores
- Elegir h3 por su tamaño :: El nivel indica jerarquía; el tamaño es de CSS.
- alt vacío en una foto informativa :: Describe lo que aporta.
@terminos
- tag :: etiqueta :: Marca de un elemento.
- attribute :: atributo :: Dato extra.
- element :: elemento :: Etiqueta con contenido.
@resumen
- HTML da significado, no apariencia.
- Un h1 y niveles sin saltos.
@recursos
- MDN: HTML :: https://developer.mozilla.org/es/docs/Web/HTML
@quiz
? ¿Dónde va el contenido visible?
* body
- head
- title
~ head contiene información.
? ¿Qué hace alt?
* Da texto alternativo a una imagen
- Cambia el tamaño
- Crea un enlace
~ Se lee si la imagen no se ve.
@examen
? ¿Qué etiqueta crea un enlace?
* a
- link
- href
~ href es su atributo.
? ¿Qué lista usarías para pasos?
* ol
- ul
- p
~ El orden importa.
? ¿Qué construye el navegador al leer HTML?
* El DOM
- Una base de datos
- Un servidor
~ Es un árbol de nodos.
? ¿Para qué sirve lang="es"?
* Para declarar el idioma
- Para traducir
- Para cambiar la letra
~ Ayuda a lectores y buscadores.

=== tablas-y-formularios
# Tablas y formularios | 35 | html-formulario-de-registro,html-tabla-de-precios,html-selector-de-pais
@objetivos
- Mostrar datos en tablas
- Crear formularios accesibles
@explica
Una **tabla** muestra datos con filas y columnas: `table`, `caption`, `thead`, `tbody`, `tr`, `th`, `td`.

Un **formulario** recoge datos: `form`, `label`, `input`, `select`, `textarea`, `button`. El tipo de input (`email`, `number`, `password`, `checkbox`, `radio`, `date`) cambia teclado y validación. `name` es la clave con que se envía.
@sirve
Para registros, búsquedas, pedidos y reportes.
@porque
La web pasó de solo leer a también recibir información.
@como
Al enviar, el navegador valida, reúne pares `name=valor` y hace una solicitud con `method` a `action`.
@diario
Un formulario de papel: cada casilla tiene su rótulo.
@codigo html
<form method="post" action="/registro"> ## Envía a /registro.
  <label for="correo">Correo</label> ## Rótulo unido por for.
  <input id="correo" name="correo" type="email" required> ## Campo obligatorio de correo.
  <button type="submit">Crear cuenta</button> ## Envía el formulario.
</form>
@guiado
Construye un formulario de contacto.
- Agrega nombre, correo y mensaje con label.
- Marca los obligatorios.
- Intenta enviarlo vacío.
- Recórrelo solo con Tab.
@solo
Formulario de reserva con fecha, personas y zona.
@proyecto
Formulario de registro más tabla de planes con precios.
@errores
- Usar placeholder como rótulo :: Desaparece al escribir; usa label.
- Tablas para maquetar :: Para eso está CSS.
@terminos
- form :: formulario :: Recoge datos.
- label :: rótulo :: Nombre del campo.
- submit :: enviar :: Mandar el formulario.
@resumen
- Cada campo con su label.
- La validación del navegador no reemplaza la del servidor.
@recursos
- MDN: Formularios :: https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms
@quiz
? ¿Qué une label con input?
* for e id
- name y type
- class y id
~ Deben coincidir.
? ¿Con qué atributo se envía el dato?
* name
- placeholder
- class
~ Es la clave del par.
@examen
? ¿Qué elemento es una celda de encabezado?
* th
- td
- tr
~ table header.
? ¿Cómo se hacen excluyentes los radio?
* Con el mismo name
- Con el mismo id
- Con required
~ Forman un grupo.
? ¿Basta required para proteger al servidor?
* No, el servidor debe validar también
- Sí, siempre
- Solo en móviles
~ Se puede enviar sin el formulario.
? ¿Qué da nombre a un fieldset?
* legend
- caption
- title
~ Describe el grupo.

=== html-profesional
# Semántica, accesibilidad y SEO | 35 | html-pagina-semantica,html-imagen-accesible,html-navegacion-accesible
@objetivos
- Usar elementos semánticos
- Aplicar accesibilidad y SEO básico
@explica
Los **elementos semánticos** dicen qué es cada parte: `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`.

La **accesibilidad** permite que todas las personas usen la página: teclado, textos alternativos, contraste, rótulos. Prefiere elementos nativos antes que ARIA.

**SEO básico**: title único, description, encabezados claros, enlaces descriptivos y buen rendimiento. **Multimedia**: `audio` y `video` con controles y subtítulos.
@sirve
Para llegar a más personas y ser encontrado.
@porque
Un `div` no comunica nada a un lector de pantalla.
@como
El navegador crea un **árbol de accesibilidad** desde el DOM; las ayudas técnicas lo recorren.
@diario
Señales en un edificio: entrada, salida y rampas.
@codigo html
<header><nav aria-label="Principal">…</nav></header> ## Cabecera con navegación nombrada.
<main> ## Contenido principal, uno por página.
  <article><h2>Noticia</h2><p>Texto…</p></article> ## Contenido independiente.
</main>
<footer>Contacto</footer> ## Pie.
@guiado
Revisa una página real.
- Navega solo con teclado.
- Comprueba que veas el foco.
- Ejecuta Lighthouse en F12.
- Anota tres mejoras.
@solo
Convierte una página hecha con div a etiquetas semánticas.
@proyecto
Página empresarial con productos y contacto, accesible y con metadatos.
@errores
- div con clic en lugar de button :: No recibe foco ni teclado.
- «Haz clic aquí» :: Describe el destino.
@terminos
- accessibility :: accesibilidad :: Uso por todas las personas.
- semantic :: semántico :: Con significado.
- SEO :: optimización para buscadores :: Ser encontrado.
@resumen
- Usa el elemento que significa lo que quieres.
- Prueba con teclado.
@recursos
- MDN: Accesibilidad :: https://developer.mozilla.org/es/docs/Web/Accessibility
@quiz
? ¿Cuántos main visibles debe haber?
* Uno
- Los que quieras
- Ninguno
~ Es el contenido principal.
? ¿Qué elemento usar para una acción?
* button
- div
- span
~ Es accesible por defecto.
@examen
? ¿Qué elemento agrupa enlaces de navegación?
* nav
- aside
- section
~ Los lectores permiten saltar a él.
? ¿Qué necesita un video con voz?
* Subtítulos
- Reproducción automática
- Un marco
~ Para quien no oye.
? ¿Qué describe la página a un buscador?
* meta description
- footer
- class
~ Suele mostrarse en resultados.
? ¿Primera regla de ARIA?
* Preferir elementos nativos
- Usarlo en todo
- Evitar botones
~ Lo nativo ya trae comportamiento.

=== fundamentos-de-css
# Selectores y modelo de caja | 35 | css-selector-de-clase,css-color-de-texto,css-tipografia-legible
@objetivos
- Escribir reglas CSS
- Dominar el modelo de caja
@explica
**CSS** define la apariencia. Una regla tiene **selector** y declaraciones: `.aviso { color: teal; }`. Selectores: elemento `p`, clase `.x`, id `#x`, descendiente `nav a`.

**Colores**: nombres, hex, `rgb()`, `hsl()`. **Unidades**: `px` fija, `rem` relativa a la letra raíz, `%`, `vw`.

**Box Model**: contenido + padding + borde + margen. Con `box-sizing: border-box`, el ancho incluye padding y borde. **Tipografía**: familia, tamaño, grosor e interlineado.
@sirve
Para dar forma y legibilidad.
@porque
Separar contenido y apariencia permite rediseñar sin reescribir.
@como
Si varias reglas coinciden, decide la **cascada**: importancia, especificidad y orden. Algunas propiedades se **heredan**.
@diario
Un cuadro: lienzo, passe-partout (padding), marco (borde) y distancia al siguiente (margen).
@codigo css
.tarjeta { ## Selecciona class="tarjeta".
  box-sizing: border-box; ## El ancho incluye relleno y borde.
  width: 300px; ## Ancho total.
  padding: 1rem; ## Espacio interior.
  border: 1px solid #ccc; ## Borde.
  margin: 1rem auto; ## Espacio exterior, centrada.
}
@guiado
Inspecciona una caja.
- Crea una tarjeta.
- Mira Computed en F12.
- Cambia padding y margin.
- Quita border-box y compara.
@solo
Da estilo a un artículo con líneas de 60 a 70 caracteres.
@proyecto
Estiliza tu página personal con 3 colores y una escala de espacios.
@errores
- Usar ids para estilos :: Su especificidad complica; usa clases.
- Abusar de !important :: Revisa la especificidad.
@terminos
- selector :: selector :: A quién se aplica.
- padding :: relleno :: Espacio interior.
- margin :: margen :: Espacio exterior.
@resumen
- Selector + propiedad + valor.
- Usa border-box.
@recursos
- MDN: CSS :: https://developer.mozilla.org/es/docs/Web/CSS
@quiz
? ¿Cómo se selecciona class="menu"?
* .menu
- #menu
- menu
~ El punto indica clase.
? ¿Qué espacio está dentro del borde?
* padding
- margin
- gap
~ margin está fuera.
@examen
? ¿Qué gana: .a o #a?
* #a
- .a
- El más largo
~ El id es más específico.
? ¿Qué unidad depende de la letra raíz?
* rem
- px
- vw
~ root em.
? width 100px, padding 10px, border-box: ¿ancho total?
* 100px
- 120px
- 110px
~ border-box lo incluye.
? Dos reglas iguales en especificidad: gana…
* La última
- La primera
- Ninguna
~ Decide el orden.

=== maquetacion
# Flexbox, Grid y diseño adaptable | 45 | css-centrar-con-flexbox,css-rejilla-de-productos,css-columnas-adaptables
@objetivos
- Distribuir con Flexbox y Grid
- Adaptar a cualquier pantalla
@explica
`display` decide cómo se comporta un elemento. **Flexbox** ordena en un eje (fila o columna). **Grid** ordena en dos (filas y columnas).

`position`: `relative`, `absolute` (respecto al ancestro posicionado), `fixed` (ventana), `sticky` (se pega al desplazarse).

**Responsive**: empieza por móvil y usa **media queries** para ampliar.
@sirve
Para que el diseño funcione del teléfono al escritorio.
@porque
Las pantallas tienen tamaños muy distintos.
@como
En flex, el espacio sobrante se reparte con `flex-grow`; en grid, con fracciones `fr`.
@diario
Flex: personas en una fila. Grid: un tablero con filas y columnas.
@codigo css
.galeria { display: grid; gap: 1rem; } ## Rejilla de una columna.
@media (min-width: 48rem) { ## Desde 768px aproximadamente.
  .galeria { grid-template-columns: repeat(3, 1fr); } ## Tres columnas iguales.
}
.barra { display: flex; justify-content: space-between; align-items: center; } ## Extremos separados y centro vertical.
@guiado
Construye una galería.
- Seis tarjetas en grid.
- Una columna en móvil.
- Tres en escritorio.
- Prueba el modo dispositivo de F12.
@solo
Cabecera con logo a la izquierda y menú a la derecha que se apile en móvil.
@proyecto
Landing page adaptable con portada, beneficios y contacto.
@errores
- Anchos fijos en px :: Usa max-width, % o fr.
- absolute para todo :: Saca del flujo; usa flex o grid.
@terminos
- flexbox :: caja flexible :: Un eje.
- grid :: rejilla :: Dos ejes.
- breakpoint :: punto de quiebre :: Ancho donde cambia el diseño.
@resumen
- Un eje: flex; dos ejes: grid.
- Móvil primero.
@recursos
- MDN: Maquetación CSS :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout
@quiz
? ¿Para filas y columnas a la vez?
* Grid
- Float
- Position
~ Trabaja en dos ejes.
? ¿Qué centra en el eje cruzado de flex?
* align-items
- justify-content
- text-align
~ justify-content es el principal.
@examen
? ¿Qué es 1fr?
* Una fracción del espacio libre
- Un píxel
- Una fila
~ Se reparte.
? sticky necesita además…
* Un desplazamiento como top
- z-index
- float
~ Indica dónde pegarse.
? Móvil primero suele usar…
* min-width
- max-height
- print
~ Amplía desde lo pequeño.
? absolute se coloca respecto a…
* Su ancestro posicionado más cercano
- El siguiente hermano
- El teclado
~ O al bloque inicial si no hay.

=== sistemas-de-diseno
# Animación, variables y sistemas | 35 | css-variables-de-color,css-foco-visible,css-transicion-suave
@objetivos
- Usar variables, pseudoclases y transiciones
- Organizar estilos
@explica
Las **variables CSS** (`--color`) guardan decisiones. Las **pseudoclases** (`:hover`, `:focus-visible`) describen estados; los **pseudoelementos** (`::before`) crean partes.

Una **transición** suaviza el cambio entre dos estados; una **animación** define fotogramas con `@keyframes`. Respeta `prefers-reduced-motion`.

Un **sistema de diseño** reúne tokens (color, espacio, letra), componentes y reglas. Arquitectura: nombres consistentes y estilos por componente. Accesibilidad visual: contraste 4.5:1 y no depender solo del color.
@sirve
Para coherencia y mantenimiento.
@porque
Con cien valores sueltos nadie sabe cuál es el correcto.
@como
Una variable se hereda por el árbol; cambiarla en un nodo afecta a sus descendientes: así funciona el modo oscuro.
@diario
Un manual de marca: colores y usos permitidos.
@codigo css
:root { --fondo: white; --texto: #1a1a1a; } ## Decisiones globales.
[data-tema="oscuro"] { --fondo: #111; --texto: #eee; } ## Mismos nombres, otros valores.
body { background: var(--fondo); color: var(--texto); } ## Usa las variables.
.boton { transition: transform 150ms ease-out; } ## Suaviza el cambio.
.boton:active { transform: scale(.97); } ## Respuesta al pulsar.
@guiado
Crea modo oscuro.
- Define tokens.
- Crea el tema alterno.
- Cambia data-tema en F12.
- Comprueba el contraste.
@solo
Diseña un botón con estados normal, hover, foco y deshabilitado.
@proyecto
Dashboard con tokens, dos temas y componentes reutilizables.
@errores
- Quitar outline sin reemplazo :: Quien usa teclado se pierde.
- Animar width o top :: Anima transform y opacity.
@terminos
- token :: token de diseño :: Decisión con nombre.
- transition :: transición :: Cambio suave.
- pseudo-class :: pseudoclase :: Estado.
@resumen
- Las decisiones viven en variables.
- Diseña todos los estados.
@recursos
- MDN: Propiedades personalizadas :: https://developer.mozilla.org/es/docs/Web/CSS/CSS_cascading_variables
@quiz
? ¿Cómo se usa una variable?
* var(--color)
- $color
- --color()
~ var lee la propiedad.
? ¿Qué pseudoclase indica foco por teclado?
* :focus-visible
- :hover
- ::before
~ Aparece cuando hace falta verlo.
@examen
? ¿Contraste mínimo para texto normal (AA)?
* 4.5:1
- 1:1
- 2:1
~ Es el criterio WCAG AA.
? ¿Qué propiedades conviene animar?
* transform y opacity
- width y height
- top y left
~ No recalculan el diseño.
? ¿Qué respeta a quien se marea?
* prefers-reduced-motion
- prefers-color-scheme
- min-width
~ Reduce el movimiento.
? ¿Qué es un pseudoelemento?
* Una parte como ::before
- Un estado
- Un selector de id
~ Los estados son pseudoclases.

=== el-lenguaje
# JavaScript: sintaxis y datos | 40 | js-constante-o-variable,js-plantilla-de-saludo,js-funcion-flecha
@objetivos
- Conocer el origen y los tipos
- Escribir JavaScript moderno
@explica
**JavaScript** nació en 1995 para dar vida a las páginas; hoy corre en navegadores y servidores. Su estándar es **ECMAScript**.

`let` y `const` tienen ámbito de bloque; `var` es antigua y de función: evítala. Tipos: string, number, boolean, `null` (vacío a propósito), `undefined` (sin valor), bigint, symbol y object.

**Template literals**: `` `Hola ${nombre}` ``. **Arrow functions**: `(a) => a * 2`. `??` da valor por defecto ante null o undefined.
@sirve
Es el único lenguaje que el navegador ejecuta de forma nativa en las páginas.
@porque
HTML y CSS no pueden calcular ni reaccionar con lógica propia.
@como
El motor analiza el texto, lo compila mientras se ejecuta y trabaja en un solo hilo.
@diario
HTML es el cuerpo, CSS la ropa y JavaScript los movimientos.
@codigo js
const nombre = "Ana"; ## Texto constante.
const edad = null; ## Vacío a propósito.
const mostrar = (n, e) => `${n}: ${e ?? "sin dato"}`; ## Flecha con plantilla y valor por defecto.
console.log(mostrar(nombre, edad)); ## Ana: sin dato
console.log(0.1 + 0.2 === 0.3); ## false: los decimales son aproximados.
@guiado
Explora tipos en el editor libre.
- Muestra typeof de cinco valores.
- Compara "5" == 5 y "5" === 5.
- Cambia ?? por || con 0.
@solo
Crea una función flecha que formatee un precio con dos decimales.
@proyecto
Conversor de monedas con tabla de tasas.
@errores
- Usar == :: Convierte tipos; usa ===.
- Confundir null y undefined :: null lo pones tú; undefined es ausencia.
@terminos
- arrow function :: función flecha :: Sintaxis corta.
- template literal :: plantilla :: Texto con ${}.
- engine :: motor :: Programa que ejecuta JS.
@resumen
- const, let y ===.
- ?? respeta el 0 y el texto vacío.
@recursos
- MDN: Guía de JavaScript :: https://developer.mozilla.org/es/docs/Web/JavaScript/Guide
@quiz
? ¿Qué da 0 ?? 5?
* 0
- 5
- null
~ 0 no es null ni undefined.
? ¿Qué ámbito tiene let?
* De bloque
- Global siempre
- De archivo
~ Vive en sus llaves.
@examen
? ¿typeof null?
* "object"
- "null"
- "undefined"
~ Es una rareza histórica.
? ¿Qué devuelve () => 5 al llamarla?
* 5
- undefined
- Una función
~ Retorno implícito.
? "5" === 5 es…
* false
- true
- Error
~ Tipos distintos.
? ¿Qué da Number("abc")?
* NaN
- 0
- undefined
~ No es un número.

=== datos-y-colecciones
# Arrays y objetos modernos | 45 | js-duplicar-con-map,js-ordenar-numeros,js-suma-con-reduce
@objetivos
- Transformar colecciones
- Copiar sin mutar y usar JSON
@explica
`map` transforma, `filter` selecciona, `find` busca, `some/every` comprueban, `reduce` acumula, `sort` ordena (y modifica).

**Destructuring** extrae: `const { nombre } = u`. **Spread** copia: `{ ...u, edad: 5 }`. **Rest** reúne: `(...nums)`.

**JSON** es texto para intercambiar datos: `JSON.stringify` y `JSON.parse`. Las **expresiones regulares** describen patrones: `/^\d+$/`.
@sirve
Para casi toda la lógica de una aplicación.
@porque
Decir qué quieres es más claro que repetir ciclos.
@como
Cada método llama a tu función por elemento. Spread copia solo el primer nivel: lo anidado se comparte.
@diario
Una fábrica: map pinta cada pieza, filter descarta, reduce pesa el total.
@codigo js
const ventas = [{ p: "Pan", t: 5 }, { p: "Té", t: 20 }]; ## Datos.
const grandes = ventas.filter((v) => v.t > 10); ## Solo los mayores de 10.
const nombres = grandes.map((v) => v.p); ## Extrae nombres.
const total = ventas.reduce((s, v) => s + v.t, 0); ## Suma desde 0.
console.log(nombres, total); ## ["Té"] 25
@guiado
Procesa una lista de alumnos.
- Filtra aprobados.
- Extrae nombres.
- Ordena una copia.
- Calcula el promedio.
@solo
Agrupa productos por categoría con reduce.
@proyecto
Buscador de productos con texto, precio y orden.
@errores
- sort() con números :: Ordena como texto; pasa (a, b) => a - b.
- map sin return con llaves :: Con { } debes escribir return.
@terminos
- callback :: función de retorno :: Función que pasas a otra.
- spread :: propagación :: Copia elementos.
- immutable :: inmutable :: Que no se modifica.
@resumen
- map, filter y reduce no cambian el original.
- Copia antes de ordenar.
@recursos
- MDN: Array :: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array
@quiz
? ¿Qué devuelve filter?
* Un arreglo nuevo con los que cumplen
- El primero
- Un booleano
~ find da el primero.
? ¿Qué modifica el original?
* sort
- map
- filter
~ Copia antes.
@examen
? [1,2].map(n => { n * 2 }) da…
* [undefined, undefined]
- [2, 4]
- Error
~ Falta return.
? const {a, ...r} = {a:1,b:2}. ¿r?
* {b:2}
- {a:1}
- 2
~ Rest reúne lo demás.
? ¿JSON.parse("{mal}")?
* Lanza un error
- null
- {}
~ Usa try/catch.
? ¿Por qué reduce lleva 0 al final?
* Es el valor inicial
- Es el índice
- Es opcional siempre
~ Cubre el arreglo vacío.

=== como-piensa-javascript
# Scope, closures, this y clases | 50 | js-ambito-de-bloque,js-multiplicador,js-clase-rectangulo
@objetivos
- Explicar closures y hoisting
- Usar this, prototipos y clases
@explica
**Scope**: dónde existe una variable. **Hoisting**: las declaraciones `function` se pueden usar antes; let y const, no. **Closure**: una función recuerda las variables del lugar donde nació.

**this** depende de cómo se llama la función; las flechas usan el this de fuera. Los objetos heredan por **prototipos**; las **clases** son una forma clara de usarlos. **POO**: encapsular, heredar, polimorfismo. **Programación funcional**: funciones puras y composición.
@sirve
Para leer código real y evitar errores difíciles.
@porque
Las funciones son valores: viajan, y necesitan su contexto.
@como
Cada función guarda un enlace a su entorno léxico. Al buscar una propiedad, el motor sube por la cadena de prototipos.
@diario
Closure: una mochila con las cosas de la casa donde naciste.
@codigo js
function contador() { ## Crea un entorno.
  let n = 0; ## Privada.
  return () => ++n; ## La flecha recuerda n.
}
const c = contador(); ## c conserva su n.
console.log(c(), c()); ## 1 2
class Perro { constructor(n) { this.n = n; } hablar() { return `${this.n}: guau`; } } ## Clase con dato y método.
console.log(new Perro("Rex").hablar()); ## Rex: guau
@guiado
Observa closures.
- Crea dos contadores.
- Comprueba que son independientes.
- Intenta leer n desde fuera.
@solo
Crea una clase Temporizador con iniciar y total.
@proyecto
Gestión de empleados con clases y herencia.
@errores
- Pasar obj.metodo suelto :: Pierde this; usa bind o una flecha.
- Herencia profunda :: Prefiere composición.
@terminos
- closure :: clausura :: Función con su entorno.
- hoisting :: elevación :: Disponibilidad anticipada.
- prototype :: prototipo :: Objeto del que se hereda.
@resumen
- this depende de la llamada.
- Un closure guarda estado privado.
@recursos
- MDN: Closures :: https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Closures
@quiz
? ¿Qué recuerda un closure?
* Las variables donde nació
- Solo sus parámetros
- El DOM
~ Su entorno léxico.
? ¿De dónde toma this una flecha?
* Del ámbito exterior
- Del objeto llamado
- De window siempre
~ No tiene this propio.
@examen
? ¿Se puede usar una const antes de declararla?
* No, da error
- Sí, vale undefined
- Sí, vale null
~ Zona muerta temporal.
? ¿Qué hace super()?
* Llama al constructor de la clase base
- Crea un closure
- Copia el objeto
~ Es obligatorio antes de this.
? ¿Qué es una función pura?
* Mismo resultado y sin efectos
- Sin parámetros
- Asíncrona
~ Es fácil de probar.
? Polimorfismo es…
* Distintos objetos responden al mismo método
- Tener muchas variables
- Copiar clases
~ Cada uno a su manera.

=== el-navegador
# DOM, eventos y almacenamiento | 45 | js-escapar-html,js-lista-a-html,js-validar-obligatorio
@objetivos
- Modificar la página y responder a eventos
- Validar y guardar datos
@explica
El **DOM** es el árbol de la página. `document.querySelector` busca; `textContent` cambia texto; `createElement` crea; `classList` maneja clases.

Los **eventos** avisan: `addEventListener("click", f)`. `preventDefault` evita el comportamiento normal (enviar el formulario). Los eventos **burbujean** hacia los padres.

**localStorage** conserva textos; **sessionStorage**, hasta cerrar la pestaña. No guardes secretos allí.
@sirve
Para páginas interactivas.
@porque
Recargar por cada acción sería lento.
@como
El navegador espera eventos, ejecuta tu función y luego vuelve a dibujar.
@diario
Un timbre: addEventListener es decidir qué harás cuando suene.
@codigo js
const form = document.querySelector("form"); ## Busca el formulario.
form.addEventListener("submit", (e) => { ## Al enviar.
  e.preventDefault(); ## Evita recargar.
  const datos = new FormData(form); ## Lee los campos.
  document.querySelector("#saludo").textContent = `Hola, ${datos.get("nombre")}`; ## Texto seguro.
});
@guiado
Crea un contador en tu equipo.
- HTML con botón y span.
- Escucha click.
- Actualiza textContent.
- Guarda en localStorage.
@solo
Muestra los caracteres restantes de un textarea.
@proyecto
Lista de tareas que se conserva al recargar.
@errores
- innerHTML con datos del usuario :: Permite inyectar código; usa textContent.
- querySelector devuelve null :: El elemento no existe todavía.
@terminos
- DOM :: modelo de objetos :: Árbol de la página.
- event :: evento :: Aviso de algo.
- bubbling :: burbujeo :: Subida por los padres.
@resumen
- Estado primero, pantalla después.
- textContent es seguro.
@recursos
- MDN: DOM :: https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model
@quiz
? ¿Qué evita que el formulario recargue?
* preventDefault
- stop
- return 0
~ Cancela la acción normal.
? ¿Qué guarda localStorage?
* Textos
- Funciones
- Archivos
~ Serializa con JSON.
@examen
? ¿Qué propiedad inserta texto sin riesgo?
* textContent
- innerHTML
- outerHTML
~ No interpreta etiquetas.
? ¿Qué es delegar eventos?
* Escuchar en el padre
- Copiar eventos
- Eliminar oyentes
~ Aprovecha el burbujeo.
? ¿Cuándo se borra sessionStorage?
* Al cerrar la pestaña
- Nunca
- Al recargar
~ Dura la sesión de la pestaña.
? querySelector sin coincidencias da…
* null
- []
- Error
~ Compruébalo.

=== asincronia-y-modulos
# Promesas, fetch y módulos | 50 | js-promesa-resuelta,js-con-await,js-respuesta-http
@objetivos
- Esperar operaciones sin bloquear
- Organizar en módulos
@explica
Algunas operaciones tardan. Una **promesa** representa un resultado futuro: pendiente, cumplida o rechazada. `async/await` permite escribirla como código normal; los fallos se atrapan con `try/catch`.

**fetch** hace solicitudes HTTP. No falla con un 404: comprueba `res.ok`.

**Event Loop**: primero el código síncrono, luego microtareas (promesas) y después tareas (temporizadores). **Módulos**: `export` e `import`. **Optimización**: debounce, paralelo, caché.
@sirve
Para hablar con servidores sin congelar la página.
@porque
JavaScript tiene un solo hilo: esperar parado bloquearía todo.
@como
El navegador realiza la espera; al terminar, pone la continuación en una cola que el event loop atiende.
@diario
Pides comida y te dan un aparato que vibra: sigues conversando hasta que avisa.
@codigo js
async function cargar(url) { ## Función asíncrona.
  const res = await fetch(url); ## Espera la respuesta.
  if (!res.ok) throw new Error(`HTTP ${res.status}`); ## Trata errores HTTP.
  return res.json(); ## Convierte el cuerpo.
}
try { console.log(await cargar("/datos.json")); } ## Intenta.
catch (e) { console.log("No se pudo cargar:", e.message); } ## Atrapa el fallo.
@guiado
Predice el orden.
- Escribe A, setTimeout B y promesa C.
- Anota tu predicción.
- Ejecuta y compara.
@solo
Escribe esperar(ms) y úsala con await.
@proyecto
Consulta una API pública con estados de carga, error y vacío.
@errores
- Olvidar await :: Obtienes una promesa.
- await en serie innecesario :: Usa Promise.all si son independientes.
@terminos
- promise :: promesa :: Resultado futuro.
- event loop :: ciclo de eventos :: Organiza las tareas.
- module :: módulo :: Archivo con import/export.
@resumen
- await dentro de try/catch.
- fetch no rechaza por estados HTTP.
@recursos
- MDN: JavaScript asíncrono :: https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Async_JS
@quiz
? ¿fetch rechaza con un 404?
* No
- Sí
- Solo con await
~ Revisa res.ok.
? ¿Qué va antes: promesa o setTimeout 0?
* La promesa
- setTimeout
- Al azar
~ Microtareas primero.
@examen
? ¿Qué devuelve una función async?
* Una promesa
- Un texto
- undefined
~ Siempre.
? Para esperar varias independientes…
* Promise.all
- for con await
- setTimeout
~ En paralelo.
? ¿Qué palabra expone una función del módulo?
* export
- import
- return
~ import la recibe.
? Debounce sirve para…
* Esperar a que cesen las llamadas
- Repetir siempre
- Ordenar
~ Por ejemplo al escribir.

=== tipos-esenciales
# Tipar datos y funciones | 40 | ts-variables-tipadas,ts-funcion-tipada,ts-literales-permitidos
@objetivos
- Anotar tipos, interfaces y uniones
- Reducir tipos
@explica
**TypeScript** es JavaScript más comprobación de tipos antes de ejecutar. Tipos: `string`, `number`, `boolean`, `number[]`. Funciones: `(a: number): number`.

`interface` y `type` describen formas. **Unión**: `string | number`. Literales: `"abierto" | "cerrado"`, que suelen reemplazar a los **enums**. **Narrowing**: al comprobar `typeof`, TypeScript sabe cuál es.
@sirve
Para detectar errores al escribir y documentar.
@porque
En proyectos grandes, un nombre mal escrito puede romper lejos.
@como
El compilador analiza, informa errores y elimina los tipos: en ejecución solo queda JavaScript.
@diario
Un molde: solo entra la pieza con esa forma.
@codigo ts
interface Producto { nombre: string; precio: number; oferta?: boolean } ## Forma con campo opcional.
function etiqueta(p: Producto): string { ## Recibe Producto, devuelve texto.
  return `${p.nombre}: ${p.precio}`; ## Solo propiedades existentes.
}
console.log(etiqueta({ nombre: "Pan", precio: 2 })); ## Compila y muestra Pan: 2.
@guiado
Provoca errores en el editor TS.
- Pasa precio como texto.
- Lee el mensaje.
- Omite nombre.
- Corrige.
@solo
Tipa una función que reciba texto o número y devuelva su longitud o valor.
@proyecto
Convierte tu inventario a TypeScript sin any.
@errores
- Usar any :: Apaga la comprobación; usa unknown.
- Creer que valida datos externos :: Los tipos desaparecen al ejecutar.
@terminos
- type :: tipo :: Conjunto de valores.
- union :: unión :: Uno u otro.
- narrowing :: reducción :: Precisar el tipo.
@resumen
- Los tipos existen al compilar.
- Uniones literales evitan valores inválidos.
@recursos
- TypeScript: Manual :: https://www.typescriptlang.org/docs/handbook/intro.html
@quiz
? ¿Existen los tipos al ejecutar?
* No
- Sí
- Solo interfaces
~ Se eliminan.
? ¿Qué significa apodo?: string?
* Puede faltar
- Es obligatorio
- Es número
~ Es opcional.
@examen
? ¿Alternativa segura a any?
* unknown
- object
- void
~ Obliga a comprobar.
? Tras if (typeof x === "string"), x es…
* string
- any
- unknown
~ Narrowing.
? ¿Tipo de una lista de números?
* number[]
- [number]
- numbers
~ [number] es una tupla de uno.
? ¿Qué tipo devuelve una función que no devuelve nada?
* void
- null
- never
~ never es que no termina.

=== tipos-avanzados
# Generics, clases y utilidades | 45 | ts-caja-generica,ts-cambios-parciales,ts-generico-primero
@objetivos
- Escribir código genérico
- Configurar TypeScript
@explica
Un **genérico** es un tipo por parámetro: `function primero<T>(x: T[])`. `extends` lo restringe; `keyof` obtiene claves.

**Utility types**: `Partial`, `Pick`, `Omit`, `Record`, `Readonly`. **Modificadores**: `public`, `private`, `protected`, `readonly`.

`tsconfig.json`: activa `strict`. En **React** se tipan props; en **Node.js**, solicitudes validadas con un esquema.
@sirve
Para reutilizar sin perder precisión.
@porque
Repetir una función por tipo o usar any son malas opciones.
@como
El compilador infiere T del argumento en cada llamada.
@diario
Una caja con etiqueta variable: sabes qué hay dentro.
@codigo ts
function porId<T extends { id: number }>(xs: T[], id: number): T | undefined { ## T debe tener id.
  return xs.find((x) => x.id === id); ## Conserva el tipo concreto.
}
const u = porId([{ id: 1, nombre: "Ana" }], 1); ## T se infiere.
console.log(u?.nombre); ## Puede no existir: usa ?.
@guiado
Observa la inferencia.
- Pasa otro tipo con id.
- Pasa uno sin id y lee el error.
- Quita ?. y lee el error.
@solo
Crea agrupar<T, K extends string>.
@proyecto
Cliente de API tipado con genéricos y validación.
@errores
- as para callar errores :: Comprueba el dato.
- Genéricos innecesarios :: Si T aparece una vez, quizá sobra.
@terminos
- generic :: genérico :: Tipo por parámetro.
- constraint :: restricción :: Límite de T.
- inference :: inferencia :: Deducción del tipo.
@resumen
- strict siempre.
- Deriva tipos en vez de repetirlos.
@recursos
- TypeScript: Generics :: https://www.typescriptlang.org/docs/handbook/2/generics.html
@quiz
? ¿Qué hace Partial<T>?
* Vuelve opcionales sus propiedades
- Las elimina
- Las hace privadas
~ Útil en actualizaciones.
? keyof {a:1,b:2} es…
* "a" | "b"
- number
- string[]
~ Unión de claves.
@examen
? ¿Qué opción activa las comprobaciones estrictas?
* strict
- fast
- noEmit
~ Agrupa varias.
? Omit<U, "clave"> da…
* U sin clave
- Solo clave
- U opcional
~ Excluye.
? ¿private en TypeScript existe al ejecutar?
* No; # sí
- Sí
- Solo en Node
~ private solo se comprueba al compilar.
? ¿Para qué sirve Record<string, number>?
* Objeto usado como mapa
- Una clase
- Una tupla
~ Claves texto, valores número.
