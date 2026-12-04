=== la-computadora-y-los-programas
# Qué es una computadora y qué es programar | 20
@objetivos
- Distinguir hardware, software y sistema operativo
- Explicar qué significa programar
@explica
La **informática** estudia cómo tratar información de forma automática. Una computadora recibe datos, los procesa y entrega un resultado.

Tiene dos partes. El **hardware** es lo físico: pantalla, teclado, memoria y procesador. El **software** son los programas: instrucciones que le dicen al hardware qué hacer.

El **sistema operativo** (Windows, Linux, macOS) es el programa que administra la máquina y permite que los demás programas la usen.

**Programar** es escribir instrucciones precisas, en orden, para resolver un problema. Quien programa escribe esas instrucciones; quien **desarrolla software**, además, entiende el problema de las personas, diseña, prueba y mantiene la solución.
@sirve
Para saber qué parte hace cada cosa y dónde buscar cuando algo falla.
@porque
Las primeras máquinas se recableaban para cada tarea. Guardar las instrucciones como software permitió que una misma máquina hiciera tareas distintas.
@como
El programa se guarda en el disco. Al abrirlo se copia a la **memoria**. El **procesador** lee las instrucciones de una en una y las ejecuta millones de veces por segundo.
@diario
Una cocina: los fogones y ollas son el hardware, la receta es el software, la persona que organiza la cocina es el sistema operativo y escribir la receta es programar.
@codigo js
console.log("Hola"); ## Le pide a la computadora mostrar el texto Hola en pantalla.
console.log(2 + 3); ## Primero calcula 2 + 3 y después muestra 5.
@guiado
Vamos a separar las partes de un teléfono.
- Escribe tres cosas que puedas tocar: son hardware.
- Escribe tres aplicaciones: son software.
- Busca en Ajustes el nombre del sistema operativo.
@solo
Elige un cajero automático y describe qué datos recibe, qué procesa y qué resultado entrega.
@proyecto
Escribe las instrucciones exactas para preparar un té y pide a alguien que las siga al pie de la letra. Corrige cada paso ambiguo.
@errores
- Creer que la computadora «entiende» lo que quieres :: Solo ejecuta exactamente lo escrito; la precisión es tu trabajo.
- Confundir memoria con almacenamiento :: La memoria se vacía al apagar; el disco conserva los datos.
@terminos
- hardware :: equipo físico :: Las partes que se pueden tocar.
- software :: programas :: Instrucciones que usa el equipo.
- operating system :: sistema operativo :: Programa que administra la máquina.
@resumen
- El hardware ejecuta; el software indica qué hacer.
- Programar es dar instrucciones precisas y ordenadas.
@recursos
- MDN: Introducción al desarrollo web :: https://developer.mozilla.org/es/docs/Learn_web_development
@quiz
? ¿Cuál de estos es software?
* Un navegador
- El teclado
- El procesador
~ Un navegador es un conjunto de instrucciones; lo demás se puede tocar.
? ¿Qué hace el sistema operativo?
* Administra la máquina y permite que otros programas la usen
- Aumenta la velocidad de Internet
- Reemplaza al procesador
~ Es el intermediario entre los programas y el hardware.
@examen
? ¿Dónde está un programa mientras se ejecuta?
* En la memoria
- Solo en la pantalla
- En el teclado
~ Se copia a la memoria para que el procesador lo lea.
? ¿Qué es programar?
* Escribir instrucciones precisas para resolver un problema
- Instalar aplicaciones
- Reparar computadoras
~ Es describir una solución paso a paso.
? ¿Qué añade el desarrollo de software a escribir código?
* Entender el problema, diseñar, probar y mantener
- Comprar hardware
- Escribir más rápido
~ El código es una parte del trabajo.
? Un programa hace algo que no querías. Lo más probable es que…
* Las instrucciones no decían lo que pensabas
- La computadora se equivocó al leer
- La pantalla esté rota
~ La máquina ejecuta lo escrito.

=== como-funciona-internet
# El viaje de una página web | 25
@objetivos
- Seguir una solicitud del navegador al servidor
- Explicar IP, dominio y alojamiento
@explica
**Internet** es una red mundial que conecta computadoras. Cuando abres una página, tu **navegador** actúa como **cliente**: pide algo. La computadora que lo entrega es el **servidor**.

Cada equipo se localiza con una **dirección IP**, un número como `203.0.113.5`. Como es difícil de recordar, usamos **dominios**, como `ejemplo.com`. El **DNS** traduce dominio a IP.

El **alojamiento web** (*hosting*) es el espacio en un servidor donde vive una página.
@sirve
Para entender por qué una página no carga y qué parte revisar.
@porque
Las personas recuerdan nombres y las máquinas usan números; separar quien pide de quien responde permite que muchos usen el mismo servicio.
@como
1. Escribes el dominio. 2. El DNS devuelve la IP. 3. El navegador abre una conexión cifrada (HTTPS). 4. Envía una **solicitud** (*request*). 5. El servidor devuelve una **respuesta** (*response*) con HTML, CSS y JavaScript. 6. El navegador dibuja la página.
@diario
Un restaurante: tú eres el cliente, el menú es la página, el mesero lleva tu pedido y la cocina es el servidor. El dominio es el nombre del local y la IP su dirección exacta.
@codigo text
GET /productos HTTP/1.1 ## El cliente pide la ruta /productos.
Host: ejemplo.com ## Indica qué sitio quiere, porque un servidor puede alojar varios.
HTTP/1.1 200 OK ## El servidor responde que todo salió bien.
Content-Type: text/html ## Avisa que lo que envía es HTML.
@guiado
Vas a mirar el viaje real.
- Abre una página y pulsa F12.
- Entra a Network (Red) y recarga.
- Elige la primera línea: mira el método, el código y el tipo de contenido.
@solo
Explica con tus palabras qué pasa desde que escribes un dominio hasta ver la página.
@proyecto
Dibuja el viaje con cinco cajas: navegador, DNS, servidor, base de datos y respuesta.
@errores
- Decir que Internet y la web son lo mismo :: La web es un servicio que usa Internet, igual que el correo.
- Pensar que el servidor es siempre una máquina especial :: Es cualquier equipo con un programa que responde solicitudes.
@terminos
- request :: solicitud :: Lo que pide el cliente.
- response :: respuesta :: Lo que entrega el servidor.
- hosting :: alojamiento :: Espacio donde vive un sitio.
@resumen
- El cliente pide, el servidor responde.
- El DNS convierte dominios en direcciones IP.
@recursos
- MDN: Cómo funciona la web :: https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
@quiz
? ¿Quién inicia la comunicación normalmente?
* El cliente
- El servidor
- El dominio
~ El servidor espera solicitudes.
? ¿Para qué sirve el DNS?
* Para obtener la IP de un dominio
- Para guardar la página
- Para cifrar contraseñas
~ Es la guía de direcciones de Internet.
@examen
? ¿Qué es una dirección IP?
* El número que localiza un equipo en la red
- El nombre de una página
- Un tipo de navegador
~ El dominio es el nombre; la IP, el número.
? ¿Qué devuelve el servidor?
* Una respuesta
- Un navegador
- Un dominio
~ A cada solicitud corresponde una respuesta.
? El dominio funciona pero la página no existe. ¿Qué parte ya funcionó?
* El DNS
- El código de la página
- Nada
~ Si el servidor respondió, el DNS ya hizo su trabajo.
? ¿Qué es el hosting?
* El lugar donde está alojado el sitio
- El cable de red
- El buscador
~ Es espacio en un servidor.

=== como-se-construye-una-aplicacion
# Frontend, backend y base de datos | 25
@objetivos
- Reconocer las partes de una aplicación
- Describir el proceso profesional
@explica
El **frontend** es lo que ves y tocas. El **backend** son las reglas que se ejecutan en el servidor. La **base de datos** guarda la información de forma ordenada. Quien trabaja en todas las partes es **full-stack**.

Una **API** es el acuerdo que usan dos programas para hablar: qué se puede pedir y qué se recibe.

El proceso profesional: entender el problema → definir requisitos → diseñar → programar → probar → desplegar → mantener.
@sirve
Para ubicar cada problema y cada tecnología en su lugar.
@porque
Separar responsabilidades permite cambiar una parte sin romper las demás y proteger los datos.
@como
Pulsas «Comprar». El frontend envía una solicitud a la API. El backend comprueba quién eres y si hay existencias. La base de datos guarda el pedido. El backend responde y el frontend muestra la confirmación.
@diario
Un banco: la ventanilla es el frontend, las reglas internas son el backend, la bóveda es la base de datos y el formulario de retiro es la API.
@codigo js
const pedido = { producto: "Libro", cantidad: 2 }; ## El frontend prepara los datos.
const existencias = 5; ## La base de datos sabe cuántos quedan.
const aceptado = pedido.cantidad <= existencias; ## El backend aplica la regla.
console.log(aceptado ? "Pedido confirmado" : "Sin existencias"); ## El frontend muestra el resultado.
@guiado
Analiza una aplicación de mensajería.
- Lista tres cosas de frontend.
- Piensa dos reglas que deba comprobar el backend.
- Indica qué datos se guardan.
@solo
Haz el mismo análisis con una tienda online.
@proyecto
Escribe los requisitos de una app para prestar libros: quién la usa, qué puede hacer y qué no.
@errores
- Poner las reglas de seguridad solo en el frontend :: El usuario puede modificarlo; el backend siempre comprueba.
- Programar antes de entender el problema :: Escribe primero los requisitos.
@terminos
- frontend :: parte visible :: Lo que usa la persona.
- backend :: parte interna :: Reglas en el servidor.
- API :: interfaz de programación :: Acuerdo para comunicar programas.
@resumen
- Frontend muestra, backend decide, base de datos recuerda.
- Se entiende el problema antes de programar.
@recursos
- MDN: Cliente y servidor :: https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview
@quiz
? ¿Dónde debe comprobarse que un usuario tiene permiso?
* En el backend
- En el color del botón
- En el navegador únicamente
~ El navegador está en manos del usuario.
? ¿Qué es una API?
* Un acuerdo para que dos programas se comuniquen
- Una base de datos
- Un lenguaje de estilos
~ Define qué se pide y qué se recibe.
@examen
? ¿Qué parte guarda la información de forma permanente?
* La base de datos
- El frontend
- El teclado
~ Es su función principal.
? ¿Qué hace una persona full-stack?
* Trabaja en frontend y backend
- Solo diseña logotipos
- Solo repara servidores
~ Conoce todas las partes.
? ¿Qué va antes de programar?
* Entender el problema y definir requisitos
- Desplegar
- Vender
~ Sin requisitos no se sabe qué construir.
? Un botón que cambia de color al tocarlo pertenece al…
* Frontend
- Backend
- DNS
~ Es parte de lo visible.

=== terminal-y-archivos
# Carpetas, rutas y comandos | 30
@objetivos
- Moverse por carpetas con la terminal
- Crear archivos y entender sus extensiones
@explica
Un **archivo** guarda información; su **extensión** (`.txt`, `.js`) indica el tipo. Una **carpeta** agrupa archivos. Una **ruta** es la dirección de un archivo: `C:\Users\ana\notas.txt` en Windows, `/home/ana/notas.txt` en Linux.

La **terminal** permite dar órdenes escribiendo. **PowerShell** es la de Windows; **Git Bash** ofrece en Windows los comandos habituales de **Linux**.

`.` es la carpeta actual y `..` la anterior. Una ruta **absoluta** empieza en la raíz; una **relativa**, donde estás.
@sirve
Casi todas las herramientas de desarrollo se manejan con comandos.
@porque
Antes de las ventanas solo había texto. Se conserva porque es exacta, rápida y se puede automatizar.
@como
La terminal recuerda una carpeta actual. Al escribir un comando busca el programa con ese nombre, lo ejecuta y muestra su salida.
@diario
La ruta es como una dirección postal: país, ciudad, calle y número.
@codigo bash
pwd ## Muestra en qué carpeta estás (print working directory).
mkdir curso ## Crea la carpeta curso (make directory).
cd curso ## Entra en ella (change directory).
echo "Hola" > nota.txt ## Escribe Hola en nota.txt; el signo > reemplaza el contenido.
ls ## Lista lo que hay (list).
cat nota.txt ## Muestra el contenido del archivo.
cd .. ## Vuelve a la carpeta anterior.
@guiado
Abre PowerShell o Git Bash.
- Escribe pwd y lee la ruta.
- Crea la carpeta práctica y entra.
- Crea un archivo y muéstralo con cat.
- Vuelve con cd ..
@solo
Crea con la terminal: proyecto/src y proyecto/docs, con un archivo en cada una.
@proyecto
Organiza la estructura de carpetas de tu curso y descríbela en un archivo.
@errores
- Usar nombres con espacios o tildes :: Usa minúsculas y guiones; si hay espacios, pon comillas.
- Borrar con rm sin revisar :: rm no usa papelera; lista antes con ls.
@terminos
- path :: ruta :: Dirección de un archivo.
- directory :: carpeta :: Agrupa archivos.
- command line :: línea de comandos :: Donde se escriben órdenes.
@resumen
- La terminal trabaja desde una carpeta actual.
- pwd, ls, cd, mkdir y cat bastan para empezar.
@recursos
- MDN: Línea de comandos :: https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Environment_setup/Command_line
@quiz
? ¿Qué hace cd ..?
* Va a la carpeta anterior
- Borra la carpeta
- Crea dos carpetas
~ Los dos puntos representan la carpeta superior.
? ¿Qué comando crea una carpeta?
* mkdir
- ls
- pwd
~ make directory.
@examen
? ¿Qué muestra pwd?
* La carpeta actual
- La contraseña
- Los procesos
~ print working directory.
? ¿Qué ruta es relativa?
* src/app.js
- C:\src\app.js
- /home/ana/app.js
~ Parte de donde estás.
? ¿Qué indica la extensión .js?
* Que el archivo contiene JavaScript
- Que es una imagen
- Que está protegido
~ La extensión sugiere el tipo.
? ¿Qué hace > en echo "a" > b.txt?
* Escribe la salida en el archivo reemplazando su contenido
- Compara dos archivos
- Añade sin borrar
~ Para añadir se usa >>.

=== editor-y-node-js
# VS Code, Node.js y npm | 35
@objetivos
- Instalar el editor y Node.js
- Crear un proyecto y ejecutar un programa
@explica
**VS Code** es un editor de código. Las **extensiones** le agregan funciones (por ejemplo ESLint). **Node.js** ejecuta JavaScript fuera del navegador. **npm** instala paquetes de otras personas, llamados **dependencias**, y los anota en `package.json`.

Las **herramientas del navegador** (F12) muestran errores en *Console*, la estructura en *Elements* y las solicitudes en *Network*.

Las **variables de entorno** guardan configuración fuera del código, como claves; suelen estar en `.env`, que no se publica.
@sirve
Es el taller donde trabajarás todos los días.
@porque
Escribir cada utilidad desde cero sería lento: los paquetes permiten reutilizar código probado.
@como
`npm install` lee `package.json`, descarga los paquetes a `node_modules` y fija versiones exactas en `package-lock.json`.
@diario
package.json es la lista de ingredientes; npm hace la compra; node_modules es la despensa.
@codigo bash
node -v ## Comprueba la versión instalada de Node.js.
mkdir hola && cd hola ## Crea una carpeta y entra en ella.
npm init -y ## Crea package.json con valores iniciales.
echo "console.log('Hola')" > index.js ## Crea un programa de una línea.
node index.js ## Ejecuta el programa y muestra Hola.
@guiado
Prepara tu entorno desde los sitios oficiales.
- Instala VS Code desde code.visualstudio.com.
- Instala la versión LTS de Node.js desde nodejs.org.
- Abre una terminal nueva y comprueba node -v.
- Ejecuta el ejemplo y cambia el texto.
@solo
Crea un programa que muestre tu nombre y la suma de dos números.
@proyecto
Crea un proyecto con un script `start` en package.json y ejecútalo con npm start.
@errores
- «node no se reconoce» :: Abre una terminal nueva o reinstala marcando la opción PATH.
- Publicar node_modules o .env :: Añádelos a .gitignore.
@terminos
- dependency :: dependencia :: Paquete que tu proyecto necesita.
- package manager :: gestor de paquetes :: Programa que los instala.
- environment variable :: variable de entorno :: Configuración fuera del código.
@resumen
- Node.js ejecuta JavaScript; npm instala paquetes.
- Los secretos van en variables de entorno.
@recursos
- Node.js: Aprender :: https://nodejs.org/en/learn
- VS Code: Documentación :: https://code.visualstudio.com/docs
@quiz
? ¿Qué archivo lista las dependencias?
* package.json
- index.html
- node_modules
~ npm lo lee para instalar.
? ¿Dónde se guarda una clave secreta?
* En una variable de entorno
- En el código publicado
- En el README
~ Así no se publica con el código.
@examen
? ¿Qué permite Node.js?
* Ejecutar JavaScript fuera del navegador
- Diseñar logotipos
- Aumentar la memoria
~ Es un entorno de ejecución.
? ¿Qué contiene node_modules?
* Los paquetes instalados
- Tus contraseñas
- El historial
~ Se puede regenerar con npm install.
? ¿En qué pestaña de F12 aparecen los errores de JavaScript?
* Console
- Elements
- Bookmarks
~ Allí también se muestra console.log.
? ¿Para qué sirve package-lock.json?
* Para fijar versiones exactas
- Para bloquear el equipo
- Para guardar imágenes
~ Todos instalan lo mismo.

=== primer-repositorio
# Tu primer repositorio con Git y GitHub | 35
@objetivos
- Guardar versiones con Git
- Publicar un repositorio
@explica
**Git** guarda la historia de tu proyecto. Cada versión guardada es un **commit**. Un **repositorio** es un proyecto con historia. **GitHub** es un servicio donde publicarlo y colaborar.

Hay tres lugares: tu carpeta de trabajo, la **zona de preparación** (*staging*) y la historia.
@sirve
Para volver atrás, entender cambios y trabajar con otras personas.
@porque
Copias como «final-2-definitivo» no dicen qué cambió ni por qué.
@como
`git add` elige qué cambios entran; `git commit` guarda una instantánea con mensaje, autor y referencia al commit anterior; `git push` la envía a GitHub.
@diario
Un álbum: eliges las fotos (add), las pegas con una nota (commit) y envías una copia a la familia (push).
@codigo bash
git init ## Convierte la carpeta en repositorio.
git status ## Muestra qué cambió.
git add index.js ## Prepara ese archivo.
git commit -m "feat: primer programa" ## Guarda una versión con un mensaje.
git remote add origin URL ## Asocia la dirección de GitHub.
git push -u origin main ## Envía la rama main.
@guiado
Publica tu proyecto hola.
- Crea una cuenta en github.com y activa la verificación en dos pasos.
- Configura git config --global user.name y user.email.
- Crea un repositorio vacío y copia su URL.
- Ejecuta los comandos del ejemplo.
@solo
Haz dos commits más y míralos con git log --oneline.
@proyecto
Publica un repositorio con README que explique qué hace y cómo se ejecuta.
@errores
- Subir .env :: Añade .gitignore antes del primer commit; si ya se subió, cambia la clave.
- Mensajes como «cambios» :: Explica qué y por qué.
@terminos
- commit :: versión guardada :: Instantánea con mensaje.
- repository :: repositorio :: Proyecto con historia.
- push :: enviar :: Subir commits.
@resumen
- add prepara, commit guarda, push publica.
- Los secretos nunca se publican.
@recursos
- Pro Git en español :: https://git-scm.com/book/es/v2
@quiz
? ¿Qué hace git commit?
* Guarda una versión en la historia local
- Publica en Internet
- Borra cambios
~ Para publicar se usa push.
? ¿Para qué sirve .gitignore?
* Para indicar qué no debe registrar Git
- Para ignorar errores
- Para borrar commits
~ Como node_modules y .env.
@examen
? ¿Qué comando prepara archivos?
* git add
- git push
- git init
~ Los lleva a staging.
? ¿Qué diferencia hay entre Git y GitHub?
* Git guarda versiones; GitHub las aloja
- Son lo mismo
- GitHub es un lenguaje
~ Git funciona sin Internet.
? ¿Qué muestra git status?
* Los cambios pendientes
- La velocidad
- Los usuarios
~ Conviene mirarlo antes de cada commit.
? Subiste una clave por error. ¿Qué es imprescindible?
* Cambiar la clave
- Solo borrar el archivo
- Cambiar el nombre del repositorio
~ Queda en la historia aunque borres el archivo.

=== pensar-en-algoritmos
# Descomponer problemas | 30
@objetivos
- Dividir un problema en partes
- Reconocer entrada, proceso y salida
@explica
El **pensamiento computacional** ordena un problema para que se pueda resolver paso a paso.

- **Descomposición**: dividir en partes pequeñas.
- **Patrones**: ver qué se repite.
- **Abstracción**: quedarse con lo importante.
- **Algoritmo**: pasos ordenados, precisos y finitos.

Aprender sintaxis es saber cómo se escribe; resolver problemas es saber qué escribir. Lo segundo se entrena antes.
@sirve
Para empezar cualquier ejercicio sin bloquearte.
@porque
Un problema grande no cabe en la cabeza; varios pequeños, sí.
@como
Pregunta siempre: ¿qué datos entran?, ¿qué debe salir?, ¿qué pasos llevan de uno a otro?, ¿qué casos raros hay?
@diario
Organizar una fiesta: lista de invitados, comida, lugar y hora se resuelven por separado.
@codigo text
Algoritmo Propina ## Nombre del algoritmo.
Leer total ## Entrada: un dato que llega.
propina <- total * 0.1 ## Proceso: calcula el 10 %.
Escribir propina ## Salida: muestra el resultado.
FinAlgoritmo ## Marca el final.
@guiado
Problema: saber si alcanza el dinero para 3 cuadernos.
- Entrada: dinero y precio.
- Proceso: multiplica el precio por 3 y compara.
- Salida: alcanza o no alcanza.
- Caso raro: dinero exacto.
@solo
Describe entrada, proceso, salida y casos raros para calcular el promedio de notas.
@proyecto
Escribe el algoritmo de un cajero que entrega un monto con la menor cantidad de billetes.
@errores
- Empezar a escribir código sin entender :: Resuelve antes un caso a mano.
- Olvidar casos límite :: Prueba cero, vacío, negativo e igual.
@terminos
- algorithm :: algoritmo :: Pasos ordenados y finitos.
- decomposition :: descomposición :: Dividir un problema.
- edge case :: caso límite :: Situación en el extremo.
@resumen
- Entrada, proceso y salida.
- Resuelve a mano antes de programar.
@recursos
- Khan Academy: Algoritmos :: https://es.khanacademy.org/computing/computer-science/algorithms
@quiz
? ¿Qué característica debe tener un algoritmo?
* Pasos precisos y un final
- Estar en inglés
- Ser muy largo
~ Sin final no resuelve nada.
? ¿Qué es abstraer?
* Quedarse con lo importante
- Copiar todos los detalles
- Escribir más rápido
~ Un mapa abstrae una ciudad.
# Pseudocódigo y diagramas de flujo | 30
@objetivos
- Escribir pseudocódigo
- Leer un diagrama de flujo
@explica
El **pseudocódigo** describe un algoritmo con palabras cercanas a un lenguaje de programación. El **diagrama de flujo** lo dibuja: óvalo para inicio y fin, paralelogramo para entrada y salida, rectángulo para proceso, rombo para decisión.

En **Algoritmos** puedes escribir pseudocódigo, verlo dibujado, ejecutarlo paso a paso y traducirlo a JavaScript.
@sirve
Para pensar la solución sin pelear con la sintaxis.
@porque
Es más barato corregir una idea en papel que en código terminado.
@como
Se sigue de arriba hacia abajo. En un rombo se toma un camino según la condición. Un ciclo vuelve a un punto anterior.
@diario
Las instrucciones de un mueble: pasos, dibujos y «si sobra una pieza, revisa el paso 3».
@codigo text
Leer edad ## Recibe un dato.
Si edad >= 18 Entonces ## Rombo: hay dos caminos.
Escribir "Puede entrar" ## Camino Sí.
Sino ## Comienza el camino No.
Escribir "No puede entrar" ## Camino No.
FinSi ## Los caminos se juntan.
@guiado
Abre la sección Algoritmos del menú.
- Pega el ejemplo.
- Ejecuta paso a paso con edad 18.
- Repite con 17 y observa el otro camino.
- Mira su traducción a JavaScript.
@solo
Escribe un algoritmo que diga cuál de dos números es mayor, o si son iguales.
@proyecto
Convierte tu algoritmo del cajero en pseudocódigo ejecutable.
@errores
- Olvidar FinSi :: Cada apertura necesita su cierre.
- Confundir <- con = :: La flecha guarda; el igual compara.
@terminos
- pseudocode :: pseudocódigo :: Algoritmo en palabras.
- flowchart :: diagrama de flujo :: Algoritmo dibujado.
- trace :: seguimiento :: Ejecutar a mano anotando valores.
@resumen
- El pseudocódigo separa la idea de la sintaxis.
- El rombo representa una decisión.
@quiz
? ¿Qué figura representa una decisión?
* Rombo
- Óvalo
- Rectángulo
~ De ella salen dos caminos.
? ¿Qué es hacer un seguimiento a mano?
* Anotar los valores en cada paso
- Escribir sin mirar
- Copiar el código
~ Permite encontrar errores de lógica.
@examen
? ¿Qué se define primero ante un problema?
* Entradas y salidas
- El color
- El lenguaje
~ Sin eso no sabes qué resolver.
? ¿Qué es reconocer patrones?
* Ver qué se repite
- Dibujar rombos
- Memorizar código
~ Lo repetido se resuelve una vez.
? x <- 5 significa…
* Guardar 5 en x
- Preguntar si x es 5
- Restar 5
~ La flecha asigna.
? ¿Cuál es un caso límite para «edad >= 18»?
* 18
- 40
- 25
~ Es justo el borde de la condición.

=== variables-y-operadores
# Variables, tipos y operadores | 35 | log-hola-programacion,log-saludo-con-nombre,log-suma-de-dos-numeros
@objetivos
- Guardar y cambiar valores
- Calcular con operadores
@explica
Una **variable** es un nombre que guarda un valor. En JavaScript: `let` si el valor cambia, `const` si no (**constante**).

**Tipos**: número (`5`), texto o *string* (`"hola"`), booleano (`true`/`false`).

**Operadores**: `+ - * /` y `%` (resto de dividir). Multiplicación y división van primero; los paréntesis mandan. Con textos, `+` une.
@sirve
Para recordar datos y hacer cálculos.
@porque
Sin nombres habría que repetir los valores y no podrían cambiar.
@como
La memoria reserva un lugar y lo asocia al nombre. Al asignar, primero se calcula la derecha y después se guarda en la izquierda.
@diario
Una caja con etiqueta: la etiqueta es el nombre, lo de dentro es el valor. Al meter algo nuevo, lo anterior se reemplaza.
@codigo js
const precio = 20; ## Constante: no cambiará.
let cantidad = 3; ## Variable: puede cambiar.
cantidad = cantidad + 1; ## Calcula 3 + 1 y guarda 4.
console.log(precio * cantidad); ## Muestra 80.
console.log(17 % 5); ## Resto de 17 entre 5: 2.
@guiado
En el editor libre calcula el área de un cuarto.
- Crea const largo = 5 y const ancho = 4.
- Crea const area = largo * ancho.
- Muéstrala y cambia los valores.
@solo
Muestra cuántos minutos hay en 3 horas y 20 minutos usando variables.
@proyecto
Un recibo con tres productos, subtotal, impuesto y total.
@errores
- "5" + 2 da "52" :: Es texto; convierte con Number("5").
- Reasignar una const :: Usa let si va a cambiar.
@terminos
- variable :: variable :: Nombre que guarda un valor.
- string :: cadena de texto :: Texto entre comillas.
- operator :: operador :: Símbolo que calcula.
@resumen
- const por defecto, let si cambia.
- % da el resto de una división.
@recursos
- MDN: Primeros pasos con JavaScript :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting
@quiz
? ¿Cuánto es 10 % 3?
* 1
- 3
- 3.33
~ 10 = 3 × 3 + 1.
? ¿Qué muestra console.log("2" + "3")?
* 23
- 5
- Error
~ Con textos, + une.
@examen
? ¿Qué palabra declara un valor que no se reasigna?
* const
- let
- if
~ Protege de cambios accidentales.
? ¿Cuánto vale 2 + 3 * 4?
* 14
- 20
- 24
~ La multiplicación va primero.
? let x = 5; x = x + 2; ¿Cuánto vale x?
* 7
- 5
- 52
~ Se calcula la derecha y se guarda.
? ¿Qué tipo es true?
* Booleano
- Texto
- Número
~ Solo hay dos: true y false.

=== condicionales
# Tomar decisiones | 35 | log-par-o-impar,log-mayor-de-edad,log-dia-de-la-semana
@objetivos
- Comparar valores
- Elegir caminos con if y switch
@explica
**Comparación**: `===` igual, `!==` distinto, `<`, `>`, `<=`, `>=`. El resultado es booleano.

**Lógicos**: `&&` (y), `||` (o), `!` (no).

`if` ejecuta un bloque si la condición es verdadera; `else`, si no. `else if` añade más casos: se toma **el primero** que se cumple. `switch` compara un valor con varios casos y cada uno termina con `break`.
@sirve
Para que el programa reaccione a los datos.
@porque
Sin decisiones haría siempre lo mismo.
@como
Se evalúa la condición a true o false y el procesador salta al bloque correspondiente.
@diario
Si llueve, llevas paraguas; si no, gafas de sol.
@codigo js
const nota = 75; ## Dato de ejemplo.
if (nota >= 90) { ## Primer caso, el más exigente.
  console.log("Excelente"); ## Solo si es 90 o más.
} else if (nota >= 60) { ## Se llega aquí si no fue 90 o más.
  console.log("Aprobado"); ## Se ejecuta con 75.
} else { ## Cualquier otro caso.
  console.log("Reprobado"); ## Menos de 60.
}
@guiado
Escribe un control de acceso.
- Crea edad y tieneEntrada.
- Usa && para exigir ambas.
- Prueba las cuatro combinaciones.
@solo
Muestra si un número es positivo, negativo o cero.
@proyecto
Una calculadora que elige la operación con switch y evita dividir entre cero.
@errores
- Usar = en vez de === :: = guarda; === compara.
- Escribir 10 < n < 20 :: Son dos comparaciones: n > 10 && n < 20.
- Olvidar break :: Se ejecuta también el caso siguiente.
@terminos
- condition :: condición :: Expresión verdadera o falsa.
- boolean :: booleano :: true o false.
- branch :: rama :: Camino posible.
@resumen
- El primer caso verdadero gana.
- && exige ambas; || basta con una.
@recursos
- MDN: Condicionales :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Conditionals
@quiz
? ¿Cuánto vale true && false?
* false
- true
- Error
~ Ambas deben ser verdaderas.
? ¿Qué operador compara igualdad estricta?
* ===
- =
- =>
~ No convierte tipos.
@examen
? Si edad es 18, ¿qué da edad > 18?
* false
- true
- 18
~ No es mayor: es igual.
? ¿Cuánto vale !true || true?
* true
- false
- Error
~ false || true es true.
? ¿Por qué se pregunta primero nota >= 90 y después >= 60?
* Porque gana la primera condición verdadera
- Por estética
- No importa el orden
~ Al revés, 95 entraría en el primer caso.
? ¿Qué hace break en switch?
* Sale del switch
- Detiene el programa
- Repite el caso
~ Evita continuar con el siguiente.

=== ciclos
# Repetir con control | 40 | log-contar-hasta-n,log-suma-del-1-al-n,log-contar-digitos
@objetivos
- Usar for, while y do while
- Contar y acumular
@explica
Un **ciclo** repite instrucciones. `for` conviene si sabes cuántas veces; `while` si depende de una condición; `do while` si debe ocurrir **al menos una vez**.

Un **contador** suma de uno en uno. Un **acumulador** junta valores: empieza en 0 para sumas y en 1 para productos.
@sirve
Para procesar muchos datos con pocas líneas.
@porque
Copiar la misma línea mil veces no es viable.
@como
El for tiene tres partes: inicio; condición que se revisa antes de cada vuelta; avance tras cada vuelta.
@diario
Subir una escalera: mientras queden peldaños, sube uno.
@codigo js
let suma = 0; ## Acumulador: empieza en 0.
for (let i = 1; i <= 4; i++) { ## i toma 1, 2, 3 y 4.
  suma = suma + i; ## Añade cada número.
}
console.log(suma); ## Muestra 10.
@guiado
Haz el seguimiento del ejemplo.
- Dibuja columnas i y suma.
- Anota cada vuelta: 1-1, 2-3, 3-6, 4-10.
- Comprueba con el editor.
@solo
Muestra los múltiplos de 5 entre 1 y 50.
@proyecto
Simula ahorrar cada mes hasta alcanzar una meta y muestra cuántos meses tarda.
@errores
- Ciclo infinito :: Algo dentro debe acercarse a que la condición sea falsa.
- Una vuelta de más o de menos :: Revisa si va < o <=.
@terminos
- loop :: ciclo :: Repetición.
- counter :: contador :: Cuenta de uno en uno.
- accumulator :: acumulador :: Junta valores.
@resumen
- for: cantidad conocida; while: condición.
- Inicializa el acumulador fuera del ciclo.
@recursos
- MDN: Bucles :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Loops
@quiz
? ¿Cuántas vueltas da for (let i = 0; i < 3; i++)?
* 3
- 2
- 4
~ i vale 0, 1 y 2.
? ¿Cuál se ejecuta al menos una vez?
* do while
- while
- for
~ Revisa la condición al final.
@examen
? ¿En qué valor empieza un acumulador de productos?
* 1
- 0
- 10
~ Con 0 todo daría 0.
? ¿Qué causa un ciclo infinito?
* Que la condición nunca sea falsa
- Usar for
- Sumar 1
~ Nada la hace cambiar.
? ¿Qué conviene si no sabes cuántas repeticiones habrá?
* while
- for
- switch
~ Depende de una condición.
? let s=0; for (let i=2;i<=6;i+=2) s+=i; ¿s?
* 12
- 6
- 20
~ 2 + 4 + 6.

=== funciones
# Crear y usar funciones | 40 | log-funcion-doble,log-funcion-espar,log-arregla-el-ambito
@objetivos
- Definir funciones con parámetros
- Devolver valores y entender el ámbito
@explica
Una **función** es un bloque con nombre que se puede reutilizar. Los **parámetros** son los nombres que recibe; los **argumentos**, los valores reales al llamarla. `return` **devuelve** un resultado y termina.

El **ámbito** (*scope*) es dónde existe una variable: lo declarado dentro de `{ }` con let o const solo vive ahí.
@sirve
Para no repetir código y darle nombre a las ideas.
@porque
Cambiar una regla en un solo lugar evita errores.
@como
Al llamarla se crea un espacio nuevo para sus variables; al devolver, se elimina y el resultado reemplaza a la llamada.
@diario
Una licuadora: metes ingredientes (argumentos) y entrega un jugo (retorno).
@codigo js
function precioFinal(precio, descuento) { ## Dos parámetros.
  const rebaja = precio * descuento / 100; ## Variable local.
  return precio - rebaja; ## Devuelve el resultado.
}
console.log(precioFinal(200, 10)); ## Argumentos 200 y 10: muestra 180.
@guiado
Crea una función que salude.
- Escribe function saludar(nombre).
- Devuelve "Hola, " + nombre.
- Llámala con dos nombres.
@solo
Escribe una función que convierta horas en minutos.
@proyecto
Un sistema de salarios con funciones para bruto, impuesto y neto.
@errores
- Usar console.log en vez de return :: Mostrar no es devolver.
- Escribir saludar en vez de saludar() :: Sin paréntesis no se ejecuta.
@terminos
- function :: función :: Bloque reutilizable.
- argument :: argumento :: Valor al llamar.
- scope :: ámbito :: Dónde existe una variable.
@resumen
- Los parámetros reciben, return devuelve.
- Una función debería hacer una sola cosa.
@recursos
- MDN: Funciones :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Functions
@quiz
? ¿Qué devuelve una función sin return?
* undefined
- 0
- null
~ No hay valor devuelto.
? En suma(2, 3), 2 y 3 son…
* Argumentos
- Parámetros
- Ámbitos
~ Son valores reales.
@examen
? ¿Qué ocurre tras ejecutar return?
* La función termina
- Se repite
- Se muestra en pantalla
~ Lo siguiente no se ejecuta.
? ¿Dónde existe una let declarada dentro de un bloque?
* Solo en ese bloque
- En todo el programa
- En otro archivo
~ Es su ámbito.
? ¿Qué ventaja principal tienen las funciones?
* Reutilizar y nombrar ideas
- Ocupar más memoria
- Evitar variables
~ También facilitan probar.
? function f(a, b = 2) { return a + b } ¿f(3)?
* 5
- 3
- NaN
~ b usa su valor por defecto.

=== arreglos-y-objetos
# Organizar muchos datos | 45 | log-sumar-un-arreglo,log-ficha-de-persona,log-sumar-una-matriz
@objetivos
- Usar arreglos y matrices
- Representar cosas con objetos
@explica
Un **arreglo** (*array*) es una lista ordenada: `[7, 9, 4]`. Las posiciones empiezan en **0**; `length` dice cuántos hay; `push` agrega al final.

Una **matriz** es un arreglo de arreglos: `m[fila][columna]`.

Un **objeto** describe algo con propiedades: `{ nombre: "Ana", edad: 30 }` y se lee con `persona.nombre`.
@sirve
Para tratar colecciones y describir cosas del mundo.
@porque
Crear nota1, nota2, nota3… no escala.
@como
El índice indica a cuántos lugares del inicio está el elemento. Los arreglos y objetos se pasan por **referencia**: dos variables pueden apuntar al mismo.
@diario
Arreglo: casilleros numerados. Objeto: una ficha con campos.
@codigo js
const notas = [8, 6, 10]; ## Tres elementos: índices 0, 1 y 2.
let suma = 0; ## Acumulador.
for (const n of notas) suma += n; ## Recorre cada valor.
console.log(suma / notas.length); ## Promedio: 8.
const producto = { nombre: "Pan", precio: 2 }; ## Objeto con dos propiedades.
console.log(producto.nombre); ## Muestra Pan.
@guiado
Encuentra el mayor de una lista.
- Guarda el primero como mejor.
- Recorre los demás.
- Si uno es mayor, reemplázalo.
@solo
Cuenta cuántas notas son de 6 o más.
@proyecto
Un inventario con productos: agregar, vender y calcular el valor total.
@errores
- Leer arr[arr.length] :: El último es arr.length - 1.
- Creer que const b = a copia el arreglo :: Ambos apuntan al mismo; copia con [...a].
@terminos
- array :: arreglo :: Lista ordenada.
- index :: índice :: Posición desde 0.
- property :: propiedad :: Dato de un objeto.
@resumen
- Los índices empiezan en 0.
- Los objetos agrupan datos con nombre.
@recursos
- MDN: Arreglos :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Arrays
@quiz
? ¿Cuál es el primer índice?
* 0
- 1
- -1
~ Mide la distancia al inicio.
? ¿Cómo se lee la propiedad edad de p?
* p.edad
- p(edad)
- edad.p
~ Punto y nombre.
@examen
? const a=[1,2]; const b=a; b.push(3); ¿a.length?
* 3
- 2
- 1
~ Ambos nombres apuntan al mismo arreglo.
? En m = [[1,2],[3,4]], ¿m[1][0]?
* 3
- 2
- 4
~ Fila 1, columna 0.
? ¿Qué método agrega al final?
* push
- pop
- length
~ pop quita el último.
? ¿Qué conviene para describir un libro?
* Un objeto
- Un número
- Un ciclo
~ Tiene propiedades con nombre.

=== errores-y-recursividad
# Depurar y pensar recursivamente | 45 | log-corrige-el-promedio,log-division-segura,log-factorial-recursivo
@objetivos
- Encontrar errores con método
- Manejar errores y escribir recursión
@explica
Hay errores de **sintaxis** (mal escrito), de **ejecución** (falla al correr) y de **lógica** (corre, pero el resultado es incorrecto).

**Depurar**: reproduce, lee el mensaje, reduce el caso, formula una hipótesis, compruébala y corrige.

`throw` lanza un error y `try/catch` lo atrapa.

Una función **recursiva** se llama a sí misma. Necesita un **caso base** que no se llama y un **caso recursivo** que se acerca a él.
@sirve
Para resolver fallos sin adivinar y recorrer estructuras anidadas.
@porque
Ningún programa nace perfecto; y algunos problemas se definen con versiones menores de sí mismos.
@como
Cada llamada se apila en la **pila de llamadas** (*call stack*). Sin caso base, la pila se llena y aparece «Maximum call stack».
@diario
Muñecas rusas: abres una y encuentras otra menor, hasta la que no se abre.
@codigo js
function factorial(n) { ## Recibe un entero.
  if (n < 0) throw new Error("Negativo"); ## Rechaza datos inválidos.
  if (n <= 1) return 1; ## Caso base.
  return n * factorial(n - 1); ## Caso recursivo: más cerca del base.
}
try { ## Intenta lo que puede fallar.
  console.log(factorial(4)); ## Muestra 24.
} catch (e) { ## Solo si hubo error.
  console.log(e.message); ## Muestra el mensaje.
}
@guiado
Lee un error real.
- Ejecuta console.log(total); sin declarar total.
- Identifica el tipo: ReferenceError.
- Mira la línea indicada.
- Declara la variable y repite.
@solo
Escribe una función recursiva que cuente hacia atrás.
@proyecto
Toma un programa tuyo, introduce tres errores y pide a alguien que los encuentre explicando su método.
@errores
- Cambiar cosas al azar :: Cambia una sola cosa por vez.
- catch vacío :: Oculta el problema; al menos regístralo.
@terminos
- bug :: error :: Comportamiento incorrecto.
- debugging :: depuración :: Buscar y corregir.
- base case :: caso base :: Donde termina la recursión.
@resumen
- Lee el mensaje completo antes de cambiar nada.
- Toda recursión necesita caso base.
@recursos
- MDN: Qué salió mal :: https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_went_wrong
@quiz
? ¿Qué es un error de lógica?
* El programa corre pero da un resultado incorrecto
- Falta una llave
- No hay Internet
~ No produce mensaje: hay que comprobar resultados.
? ¿Qué evita la recursión infinita?
* El caso base
- Un comentario
- Usar const
~ Es donde deja de llamarse.
@examen
? ¿Primer paso al depurar?
* Reproducir el error
- Reescribir todo
- Borrar el archivo
~ Sin reproducirlo no puedes comprobar la corrección.
? ¿Qué hace throw?
* Lanza un error
- Lo oculta
- Lo muestra como aviso
~ Lo recibe el catch más cercano.
? «x is not defined» suele indicar…
* Una variable que no existe en ese ámbito
- Falta de memoria
- Un texto muy largo
~ Revisa el nombre y el ámbito.
? f(0)=0; f(n)=n+f(n-1). ¿f(3)?
* 6
- 3
- 9
~ 3 + 2 + 1 + 0.
