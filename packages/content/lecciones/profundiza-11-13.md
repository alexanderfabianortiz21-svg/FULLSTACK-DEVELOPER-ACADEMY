=== control-de-versiones
# Ramas, fusiones y conflictos | 40 | git-historial-de-commits
@objetivos
- Trabajar en ramas sin afectar la rama principal
- Fusionar con merge y entender rebase
- Resolver un conflicto con calma
@explica
Un **commit** es una foto del proyecto con un mensaje y un enlace al commit anterior. Una **rama** es solo un nombre que apunta a un commit; al hacer un commit nuevo, la rama avanza.

El flujo habitual: crear una rama por tarea (`git switch -c login`), hacer commits pequeños y, al terminar, **fusionarla** en `main`.
- **merge** une dos historias con un commit de fusión. Conserva el historial tal como ocurrió.
- **rebase** reaplica tus commits encima de la rama destino. El historial queda en línea recta, pero **reescribe** commits: no se hace con commits que otras personas ya descargaron.

Un **conflicto** aparece cuando dos ramas cambiaron las mismas líneas. Git no adivina: marca el archivo con `<<<<<<<`, `=======` y `>>>>>>>`. Tú decides el resultado, borras las marcas, pruebas y haces commit.

Antes de fusionar, trae lo último de `main` y ejecuta las pruebas.
@sirve
Para probar ideas sin miedo y trabajar en paralelo con otras personas.
@porque
Sin ramas, un cambio a medias bloquea a todo el equipo. Con ellas, `main` siempre puede desplegarse.
@como
Git guarda objetos inmutables identificados por su hash: archivos, carpetas y commits. Una rama es un archivo diminuto con el hash de un commit. Por eso crear ramas es instantáneo.
@diario
Escribir un capítulo nuevo de un libro en una copia aparte y, cuando está listo, pasarlo al manuscrito. Si tú y tu coautora cambiasteis el mismo párrafo, os sentáis a decidir la versión final.
@codigo bash
git switch -c mejora-login ## Crea la rama y se cambia a ella.
git add src/login.ts ## Prepara el cambio.
git commit -m "feat: recordar sesión" ## Guarda la foto.
git switch main && git pull ## Vuelve a main y trae lo último.
git merge mejora-login ## Fusiona la rama.
git status ## Si hay conflicto, muestra los archivos afectados.
@guiado
Vas a provocar y resolver un conflicto.
- En un repositorio de prueba, crea un archivo con una línea y haz commit.
- Crea la rama otra y cambia esa línea; haz commit.
- Vuelve a main, cambia la misma línea de otra forma y haz commit.
- Fusiona otra, resuelve el conflicto editando el archivo y haz commit.
@solo
Usa git log --oneline --graph --all para dibujar el historial que creaste y explica cada línea.
@proyecto
Desarrolla dos funciones de tu proyecto en ramas separadas, fusiónalas y documenta en el README cómo resolviste los conflictos.
@errores
- Trabajar directamente en main :: Crea una rama por tarea.
- Hacer rebase de commits ya compartidos :: Reescribe la historia de otros; usa merge.
- Borrar las marcas sin entender el conflicto :: Lee ambas versiones y prueba el resultado.
@terminos
- branch :: rama :: Puntero móvil a un commit.
- merge :: fusión :: Unir dos historias.
- rebase :: rebase :: Reaplicar commits sobre otra base.
- merge conflict :: conflicto de fusión :: Cambios incompatibles en las mismas líneas.
@resumen
- Una rama por tarea; main siempre estable.
- merge conserva la historia; rebase la reescribe.
- Los conflictos se resuelven entendiendo ambos cambios.
@recursos
- Pro Git en español :: https://git-scm.com/book/es/v2
@quiz
? ¿Qué es una rama en Git?
* Un nombre que apunta a un commit
- Una copia completa de la carpeta
- Un servidor aparte
~ Por eso crearla es instantáneo.
? ¿Cuándo no debes hacer rebase?
* Con commits que otras personas ya descargaron
- En tu rama local sin publicar
- Nunca se puede
~ Reescribe commits ajenos.
? ¿Qué significan las marcas <<<<<<< y >>>>>>>?
* Las dos versiones en conflicto
- Un error de sintaxis
- Código comentado
~ Tú decides el resultado y las borras.

# Deshacer cambios y recuperar trabajo | 40 | git-ancestro-comun,git-deshacer-sin-perder
@objetivos
- Elegir entre restore, revert y reset según el caso
- Guardar trabajo a medias con stash
- Recuperar commits perdidos con reflog
@explica
Git casi nunca pierde nada, pero hay que saber qué herramienta usar:
- `git restore archivo`: descarta cambios **sin commit** en un archivo.
- `git restore --staged archivo`: lo saca del área de preparación sin perder el cambio.
- `git commit --amend`: corrige el **último** commit, si aún no lo compartiste.
- `git revert <commit>`: crea un commit **nuevo** que deshace otro. Es la forma segura en ramas compartidas.
- `git reset --soft HEAD~1`: deshace el último commit y conserva los cambios preparados.
- `git reset --hard`: descarta todo. Peligroso: lo que no esté en un commit se pierde.

`git stash` guarda tus cambios a medias para cambiar de rama; `git stash pop` los recupera.

`git reflog` registra a qué commits apuntó tu HEAD, incluso tras un reset. Es la red de seguridad para recuperar commits «perdidos».

El **ancestro común** de dos ramas es el último commit que comparten; Git lo usa para calcular qué cambió en cada una al fusionar.
@sirve
Para corregir errores sin pánico y sin destruir el trabajo de otras personas.
@porque
Los comandos que reescriben historia son útiles en local y destructivos en ramas compartidas. Conocer la diferencia evita disgustos.
@como
Un reset mueve la rama a otro commit; los commits que quedan «sueltos» siguen guardados un tiempo y el reflog conserva su hash, por eso se pueden recuperar.
@diario
En un documento compartido no borras el párrafo de otra persona: añades una nota que lo corrige (revert). En tu borrador personal sí puedes tachar y reescribir (reset).
@codigo bash
git restore src/app.ts ## Descarta cambios sin commit.
git revert a1b2c3d ## Commit nuevo que deshace a1b2c3d.
git reset --soft HEAD~1 ## Deshace el último commit, conserva el trabajo.
git stash ## Guarda el trabajo a medias.
git reflog ## Historial de HEAD para recuperar commits.
git merge-base main mi-rama ## Muestra el ancestro común.
@guiado
Vas a practicar en un repositorio de prueba.
- Haz tres commits.
- Usa git reset --hard HEAD~2 y comprueba que desaparecen.
- Busca sus hashes con git reflog.
- Recupéralos con git reset --hard seguido del hash.
@solo
Tu último commit, ya publicado en main, rompió la página de inicio. Escribe los comandos para deshacerlo sin reescribir la historia.
@proyecto
Crea una guía de rescate de una página para tu equipo con los cinco problemas más comunes de Git y su solución.
@errores
- reset --hard con cambios sin guardar :: Haz stash o commit antes.
- Usar reset en una rama compartida :: Usa revert.
- Creer que un commit borrado se perdió :: Búscalo con reflog.
@terminos
- revert :: revertir :: Commit que deshace otro.
- reset :: restablecer :: Mover la rama a otro commit.
- stash :: guardado temporal :: Cambios apartados para después.
- reflog :: registro de referencias :: Historial de movimientos de HEAD.
@resumen
- revert en ramas compartidas; reset solo en local.
- stash para cambiar de tarea sin perder trabajo.
- reflog recupera casi cualquier cosa.
@recursos
- Git: git-revert :: https://git-scm.com/docs/git-revert
@quiz
? ¿Cómo deshaces un commit ya publicado en main?
* git revert
- git reset --hard
- Borrando el repositorio
~ Crea un commit nuevo sin reescribir la historia.
? Necesitas cambiar de rama con trabajo a medias. ¿Qué usas?
* git stash
- git reset --hard
- git revert
~ Guarda el trabajo y lo recuperas después.
? ¿Qué muestra git reflog?
* Los commits a los que apuntó HEAD, incluso tras un reset
- Los commits de otras personas
- Los archivos borrados del disco
~ Es la red de seguridad de Git.

@examen
? ¿Qué comando deshace un commit ya publicado sin reescribir la historia?
* git revert
- git reset --hard
- git rm
~ Crea un commit que invierte el cambio.
? ¿Qué indican las marcas <<<<<<< en un archivo?
* Un conflicto de fusión
- Un error de sintaxis
- Un comentario de Git
~ Debes elegir y borrar las marcas.
? ¿Qué hace git stash?
* Guarda cambios sin commit para recuperarlos después
- Borra la rama
- Sube los cambios
~ Se recuperan con git stash pop.

=== trabajo-en-equipo
# Pull requests y revisión de código | 35 | git-mensaje-convencional,git-revisar-cambio
@objetivos
- Abrir un pull request fácil de revisar
- Revisar código de otras personas con comentarios útiles
- Escribir mensajes de commit claros
@explica
Un **pull request** (PR) propone fusionar una rama. Es el lugar donde el equipo revisa, comenta y aprueba el cambio, y donde la integración continua ejecuta las pruebas.

Un buen PR:
- Es **pequeño**: un cambio con un propósito. Los PR enormes se revisan mal.
- Explica **qué** cambia, **por qué** y **cómo probarlo**, con capturas si hay interfaz.
- Enlaza la tarea o el issue que resuelve.
- Pasa las pruebas antes de pedir revisión.

Al **revisar**, busca primero problemas de corrección, seguridad y comprensión; el estilo lo resuelve un formateador. Los comentarios se dirigen al código, no a la persona, y explican el motivo: «Si `items` está vacío, esto divide entre cero» en lugar de «está mal».

Los **commits convencionales** dan formato a los mensajes: `feat:` función nueva, `fix:` corrección, `docs:`, `refactor:`, `test:`. Facilitan leer el historial y generar notas de versión.
@sirve
Para que dos personas vean cada cambio antes de llegar a producción y para compartir conocimiento.
@porque
La revisión encuentra errores que su autor no ve y evita que solo una persona entienda cada parte del código.
@como
La plataforma (GitHub, GitLab) compara tu rama con la destino y muestra las diferencias. Las reglas de protección de rama pueden exigir aprobaciones y pruebas en verde antes de permitir la fusión.
@diario
Pedir a una compañera que lea tu informe antes de enviarlo al cliente. Le dices de qué trata y qué te preocupa; ella marca lo que no se entiende, sin reescribirlo entero.
@codigo text
feat(carrito): permitir cambiar la cantidad ## tipo(ámbito): resumen en imperativo.
fix(login): mostrar error si el correo no existe
Qué: el carrito permite editar la cantidad de cada producto. ## Descripción del PR.
Por qué: las personas borraban y volvían a añadir productos.
Cómo probar: añade un producto, cambia la cantidad a 3 y recarga.
@guiado
Vas a abrir tu primer pull request.
- Crea una rama con un cambio pequeño en tu proyecto.
- Súbela con git push -u origin nombre-de-rama.
- Abre el PR en GitHub con qué, por qué y cómo probar.
- Pide a alguien que lo revise o revísalo tú al día siguiente.
@solo
Reescribe cinco mensajes de commit vagos («cambios», «arreglo», «wip») como commits convencionales.
@proyecto
Configura la protección de la rama main de tu proyecto para exigir un PR con pruebas en verde.
@errores
- PR con veinte cambios distintos :: Divídelo en PR pequeños con un propósito.
- Comentar «esto está mal» :: Explica el problema y su consecuencia.
- Discutir el estilo a mano :: Usa un formateador automático.
@terminos
- pull request :: solicitud de fusión :: Propuesta de integrar una rama.
- code review :: revisión de código :: Lectura crítica de un cambio por otra persona.
- conventional commits :: commits convencionales :: Formato estándar de mensajes.
- branch protection :: protección de rama :: Reglas para fusionar en una rama.
@resumen
- PR pequeños con qué, por qué y cómo probar.
- Revisa corrección y seguridad; el estilo, automático.
- Mensajes de commit con tipo y resumen.
@recursos
- Conventional Commits :: https://www.conventionalcommits.org/es/v1.0.0/
- Google: Cómo hacer una revisión de código :: https://google.github.io/eng-practices/review/reviewer/
@quiz
? ¿Qué tamaño conviene para un PR?
* Pequeño y con un solo propósito
- Lo más grande posible para revisar una vez
- Da igual
~ Los cambios pequeños se revisan mejor.
? ¿Qué tipo de commit corresponde a corregir un error?
* fix
- feat
- docs
~ feat es para funciones nuevas.
? ¿Qué comentario de revisión es más útil?
* Si la lista está vacía, esto divide entre cero
- Esto está mal
- No me gusta
~ Explica el problema y su consecuencia.

# Issues, documentación y flujos de trabajo | 35
@objetivos
- Escribir issues que se puedan resolver
- Redactar un README útil
- Elegir un flujo de ramas para el equipo
@explica
Un **issue** describe un error o una mejora. Para un error, incluye: pasos para reproducirlo, qué esperabas, qué ocurrió, versión y capturas. Un issue sin pasos de reproducción suele quedarse abierto meses.

El **README** es la puerta del proyecto. Debe responder en minutos: qué es, cómo instalarlo y ejecutarlo, cómo probarlo, cómo configurarlo y cómo contribuir. Los comandos deben poder copiarse y funcionar.

Flujos de ramas:
- **GitHub Flow**: `main` siempre desplegable; ramas cortas por tarea; PR y fusión. Ideal para despliegue continuo.
- **Git Flow**: ramas `develop`, `release` y `hotfix`. Útil cuando se publican versiones numeradas con calendario, pero añade ceremonia.
- **Trunk-based**: todos integran en `main` varias veces al día, con funciones nuevas ocultas tras interruptores (*feature flags*).

Para la mayoría de equipos web, GitHub Flow es suficiente.
@sirve
Para que un equipo trabaje ordenado y que alguien nuevo sea productivo el primer día.
@porque
El conocimiento que solo está en la cabeza de alguien se pierde cuando esa persona se va de vacaciones.
@como
Las plantillas de issues y PR en la carpeta `.github` hacen que GitHub muestre automáticamente los campos que el equipo necesita.
@diario
Avisar al casero de una avería: «el grifo de la cocina gotea desde el lunes, cada 5 segundos, aunque esté cerrado» se arregla; «algo falla en la casa», no.
@codigo markdown
## Pasos para reproducir ## Plantilla de issue de error.
1. Entrar a /carrito con un producto.
2. Cambiar la cantidad a 0.
## Esperado
El producto se elimina del carrito.
## Ocurre
Aparece «NaN» en el total.
@guiado
Vas a mejorar el README de tu proyecto.
- Pide a alguien que intente ejecutarlo solo con el README.
- Anota cada paso donde se atascó.
- Añade lo que faltaba: requisitos, variables de entorno y comandos.
- Vuelve a probarlo con otra persona.
@solo
Escribe una plantilla de issue de error y otra de propuesta de mejora para tu proyecto.
@proyecto
Prepara tu proyecto para contribuciones externas: README, CONTRIBUTING, plantillas de issues y PR y licencia.
@errores
- Issues sin pasos para reproducir :: Incluye pasos, esperado y obtenido.
- README desactualizado :: Actualízalo en el mismo PR que cambia el comportamiento.
- Adoptar Git Flow sin necesitarlo :: Empieza simple con GitHub Flow.
@terminos
- issue :: incidencia :: Registro de un error o mejora.
- README :: léeme :: Documento principal del repositorio.
- feature flag :: interruptor de funcionalidad :: Activar funciones sin desplegar.
- trunk-based development :: desarrollo en tronco :: Integración frecuente en la rama principal.
@resumen
- Issues con pasos de reproducción.
- README que permita empezar en minutos.
- GitHub Flow para la mayoría de proyectos web.
@recursos
- GitHub Docs: Acerca de los README :: https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
@quiz
? ¿Qué es lo más importante en un issue de error?
* Los pasos para reproducirlo
- Un título en mayúsculas
- La urgencia
~ Sin reproducción es difícil arreglarlo.
? ¿Qué flujo es más simple para despliegue continuo?
* GitHub Flow
- Git Flow
- Sin ramas
~ Ramas cortas y main siempre desplegable.
? ¿Cuándo se actualiza el README?
* En el mismo cambio que modifica el comportamiento
- Una vez al año
- Al final del proyecto
~ Así nunca queda desactualizado.

@examen
? ¿Por qué conviene un pull request pequeño?
* Se revisa mejor y se fusiona antes
- Porque GitHub lo exige
- Porque ocupa menos disco
~ Los grandes esconden errores.
? ¿Qué debe tener un buen issue de error?
* Pasos para reproducirlo, resultado esperado y obtenido
- Solo el título
- La solución completa
~ Sin pasos nadie puede verlo.
? ¿Cómo se comenta en una revisión de código?
* Sobre el código, con propuestas concretas
- Sobre la persona
- Solo con aprobaciones
~ La revisión es del cambio.

=== pruebas-automatizadas
# Pruebas unitarias con Vitest | 45 | test-tu-propio-expect,test-caso-limite
@objetivos
- Escribir pruebas unitarias con la estructura preparar, actuar y comprobar
- Elegir casos normales, límite y de error
- Usar dobles de prueba con moderación
@explica
Una **prueba unitaria** comprueba una pieza pequeña (una función, una clase) de forma aislada y en milisegundos. Se escribe en tres partes, *Arrange-Act-Assert*:
1. **Preparar** los datos.
2. **Actuar**: llamar a la función.
3. **Comprobar** el resultado con `expect`.

Los casos que más errores encuentran:
- **Normal**: el uso típico.
- **Límite**: cero, vacío, uno, el máximo, valores iguales.
- **Error**: entradas inválidas; la función debe lanzar o devolver un error claro.

Cuando la función depende de algo lento o impredecible (red, fecha, base de datos), se reemplaza por un **doble**: un *stub* devuelve una respuesta fija; un *mock* o espía además registra cómo se le llamó. Abusar de los mocks hace que la prueba compruebe la implementación en vez del comportamiento.

Una prueba buena falla cuando el comportamiento se rompe y **solo entonces**.
@sirve
Para cambiar código con confianza: si rompes algo, lo sabes en segundos.
@porque
Probar a mano cada cambio es lento y se olvidan casos. Las pruebas automáticas se repiten gratis miles de veces.
@como
Vitest busca archivos `*.test.ts`, ejecuta cada `test` y cuenta cuántos `expect` fallan. En modo vigilancia vuelve a ejecutar solo las pruebas afectadas al guardar.
@diario
Comprobar una receta nueva: preparas ingredientes (preparar), cocinas (actuar) y pruebas el sabor (comprobar). También pruebas con la mitad de los ingredientes (límite) y sin huevos (error).
@codigo ts
import { describe, expect, test } from "vitest";
import { promedio } from "./promedio";
describe("promedio", () => { ## Agrupa las pruebas de una función.
  test("calcula el promedio de varios números", () => {
    const notas = [7, 8, 9]; ## Preparar.
    const r = promedio(notas); ## Actuar.
    expect(r).toBe(8); ## Comprobar.
  });
  test("con una sola nota devuelve esa nota", () => expect(promedio([5])).toBe(5)); ## Caso límite.
  test("con lista vacía lanza un error claro", () => expect(() => promedio([])).toThrow("vacía")); ## Caso de error.
});
@guiado
Vas a escribir tus primeras pruebas.
- Instala Vitest con npm i -D vitest.
- Escribe una función que calcule el descuento de un carrito.
- Escribe una prueba del caso normal y ejecútala con npx vitest.
- Añade los casos de carrito vacío y descuento mayor que el total.
@solo
Escribe pruebas para una función que valide contraseñas (longitud, mayúscula, número) cubriendo al menos seis casos.
@proyecto
Alcanza pruebas en todas las funciones de negocio de tu proyecto y añade npm test a tu flujo de trabajo.
@errores
- Probar solo el caso feliz :: Añade límites y errores.
- Pruebas que dependen de la fecha actual :: Inyecta el reloj o usa temporizadores falsos.
- Una prueba que comprueba diez cosas :: Una idea por prueba, con un nombre que la explique.
@terminos
- unit test :: prueba unitaria :: Comprueba una pieza aislada.
- assertion :: aserción :: Afirmación que debe cumplirse.
- edge case :: caso límite :: Entrada en el borde de lo válido.
- test double :: doble de prueba :: Sustituto de una dependencia real.
@resumen
- Preparar, actuar y comprobar.
- Caso normal, límite y error.
- Dobles solo para lo lento o impredecible.
@recursos
- Vitest: Primeros pasos :: https://vitest.dev/guide/
@quiz
? ¿Cuál es un caso límite para una función que suma una lista?
* La lista vacía
- Una lista de tres números
- Una lista de números positivos
~ Los bordes encuentran más errores.
? ¿Qué orden siguen las partes de una prueba?
* Preparar, actuar y comprobar
- Comprobar, actuar y preparar
- Actuar, preparar y comprobar
~ Arrange, Act, Assert.
? ¿Cuándo usar un doble de prueba?
* Cuando la dependencia es lenta o impredecible, como la red
- Siempre, para cada función
- Nunca
~ Abusar de ellos prueba la implementación.

# Pruebas de integración y de componentes | 45 | test-funcion-espia
@objetivos
- Probar una API con su base de datos real de pruebas
- Probar componentes de React como los usa una persona
- Medir la cobertura e interpretarla bien
@explica
Las **pruebas de integración** comprueban que varias piezas funcionan **juntas**: la ruta, la validación, el servicio y la base de datos. Son más lentas que las unitarias pero encuentran errores que estas no ven (una consulta mal escrita, un middleware olvidado).

Para la API se usa una **base de datos de pruebas** separada que se vacía antes de cada ejecución, y una librería como **Supertest** que hace peticiones al servidor sin abrir un puerto.

**React Testing Library** renderiza un componente y lo usa como una persona: busca por rol y texto, escribe y hace clic. **Jest** es una alternativa a Vitest con una API casi igual.

La **cobertura** indica qué líneas se ejecutaron durante las pruebas. Una cobertura baja señala zonas sin probar; una alta **no garantiza** que las pruebas comprueben algo útil. Úsala como mapa, no como meta.

La **pirámide de pruebas**: muchas unitarias, bastantes de integración y pocas de extremo a extremo.
@sirve
Para descubrir que las piezas no encajan antes de que lo descubran tus usuarios.
@porque
Cada pieza puede funcionar sola y fallar al conectarse con las demás.
@como
Supertest crea el servidor en memoria y envía peticiones HTTP reales a la aplicación de Express. La base de pruebas tiene las mismas migraciones que producción.
@diario
Probar cada pieza de un mueble (unitaria) y luego montarlo y sentarse encima (integración).
@codigo ts
import request from "supertest";
import { app } from "../src/app";
test("crear una nota y leerla", async () => {
  const creada = await request(app).post("/notas").send({ texto: "Hola" }).expect(201); ## Petición real a la app.
  const leida = await request(app).get(`/notas/${creada.body.id}`).expect(200);
  expect(leida.body.texto).toBe("Hola"); ## Comprueba que se guardó en la base.
});
test("rechaza una nota vacía", () => request(app).post("/notas").send({ texto: "" }).expect(400)); ## Validación conectada.
@guiado
Vas a probar una ruta de tu API.
- Crea una base de datos de pruebas aparte.
- Instala supertest y exporta la app sin llamar a listen.
- Escribe una prueba que cree un recurso y lo lea.
- Ejecuta la cobertura con npx vitest --coverage y busca una línea sin probar.
@solo
Escribe una prueba de un componente de formulario que compruebe que muestra un error al enviarlo vacío.
@proyecto
Añade pruebas de integración para todas las rutas de tu API, incluyendo los errores 400, 401, 403 y 404.
@errores
- Probar contra la base de datos de desarrollo :: Usa una base de pruebas separada.
- Perseguir el 100 % de cobertura :: Prioriza la lógica importante y los errores.
- Pruebas que dependen del orden de ejecución :: Cada prueba prepara sus propios datos.
@terminos
- integration test :: prueba de integración :: Comprueba varias piezas juntas.
- code coverage :: cobertura de código :: Porcentaje de código ejecutado por las pruebas.
- test pyramid :: pirámide de pruebas :: Proporción recomendada de tipos de prueba.
- fixture :: datos de prueba :: Datos preparados para una prueba.
@resumen
- Integración: piezas juntas con una base de pruebas.
- Componentes: como los usa una persona.
- La cobertura es un mapa, no una meta.
@recursos
- Testing Library :: https://testing-library.com/docs/react-testing-library/intro/
@quiz
? ¿Contra qué base de datos se ejecutan las pruebas de integración?
* Una base de pruebas separada
- La de producción
- La de desarrollo
~ Se vacía en cada ejecución sin riesgo.
? Una cobertura del 100 % garantiza que…
* Todas las líneas se ejecutaron, no que estén bien probadas
- No hay errores
- El código es rápido
~ Ejecutar no es comprobar.
? ¿Qué pruebas deben ser más numerosas según la pirámide?
* Las unitarias
- Las de extremo a extremo
- Las manuales
~ Son rápidas y baratas.

@examen
? ¿Qué es un caso límite?
* Una entrada en el borde, como una lista vacía o cero
- La última prueba del archivo
- Una prueba lenta
~ Ahí fallan muchos programas.
? ¿Qué comprueba una prueba de integración?
* Que varias piezas funcionan juntas
- Una sola función aislada
- El diseño
~ Por ejemplo, ruta, servicio y base de datos.
? ¿Qué registra una función espía?
* Cómo y cuántas veces se llamó
- El tiempo de CPU
- El contenido del DOM
~ Comprueba colaboraciones.

=== calidad
# Pruebas de extremo a extremo con Playwright | 40 | test-error-de-borde
@objetivos
- Automatizar un recorrido completo en un navegador real
- Escribir selectores robustos
- Evitar pruebas inestables
@explica
Una prueba **de extremo a extremo** (*end-to-end*, E2E) abre un navegador real, visita tu aplicación y hace lo que haría una persona: registrarse, comprar, cerrar sesión. Comprueba que frontend, backend y base de datos funcionan juntos.

**Playwright** y **Cypress** son las herramientas más usadas. Playwright controla Chromium, Firefox y WebKit, y espera automáticamente a que los elementos estén listos.

Los **selectores** deben depender de lo que ve la persona: `getByRole("button", { name: "Pagar" })`, `getByLabel("Correo")`. Los que dependen de clases CSS se rompen con cualquier cambio de diseño.

Una prueba **inestable** (*flaky*) a veces pasa y a veces falla sin cambios. Las causas típicas: esperas fijas (`waitForTimeout`), datos compartidos entre pruebas y dependencia del orden. Se evitan con esperas a condiciones (`expect(...).toBeVisible()`), datos únicos por prueba y entornos limpios.

Como son lentas, las E2E cubren solo los **recorridos críticos**.
@sirve
Para saber que lo más importante de tu aplicación funciona de verdad antes de cada despliegue.
@porque
Las pruebas unitarias no ven que un botón quedó tapado o que una ruta del frontend llama a otra del backend que cambió.
@como
Playwright habla con el navegador por su protocolo de depuración. Antes de cada acción comprueba que el elemento es visible, estable y habilitado.
@diario
Una persona de control de calidad que entra a la tienda, elige un producto, paga y comprueba que llega el correo, igual que haría un cliente.
@codigo ts
import { expect, test } from "@playwright/test";
test("comprar un producto", async ({ page }) => {
  await page.goto("/productos"); ## Navega a la página.
  await page.getByRole("link", { name: "Rayuela" }).click(); ## Selector por rol y nombre.
  await page.getByRole("button", { name: "Añadir al carrito" }).click();
  await page.getByLabel("Cantidad").fill("2"); ## Busca el campo por su etiqueta.
  await expect(page.getByText("Total: 40 €")).toBeVisible(); ## Espera a que aparezca, sin pausas fijas.
});
@guiado
Vas a grabar tu primera prueba.
- Instala Playwright con npm init playwright.
- Ejecuta npx playwright codegen con la URL de tu aplicación.
- Haz el recorrido de inicio de sesión y copia el código generado.
- Cambia los selectores por getByRole o getByLabel y ejecútala.
@solo
Escribe una prueba E2E que compruebe que un usuario sin sesión es redirigido al inicio de sesión al entrar en una página privada.
@proyecto
Cubre con Playwright los tres recorridos críticos de tu proyecto y ejecútalos en la integración continua.
@errores
- Usar waitForTimeout :: Espera a una condición con expect.
- Selectores por clase CSS :: Usa rol, etiqueta o texto.
- Probar todo con E2E :: Resérvalas para recorridos críticos.
@terminos
- end-to-end test :: prueba de extremo a extremo :: Recorrido completo en un navegador real.
- selector :: selector :: Forma de encontrar un elemento.
- flaky test :: prueba inestable :: Prueba que falla de forma intermitente.
- headless browser :: navegador sin interfaz :: Navegador que funciona sin ventana.
@resumen
- E2E para los recorridos críticos.
- Selectores por rol, etiqueta y texto.
- Nada de esperas fijas.
@recursos
- Playwright: Escribir pruebas :: https://playwright.dev/docs/writing-tests
@quiz
? ¿Qué selector es más robusto?
* getByRole("button", { name: "Pagar" })
- .btn-primary
- div > div > button
~ Depende de lo que ve la persona.
? ¿Cómo se evita una prueba inestable por tiempos?
* Esperando una condición con expect
- Con waitForTimeout(5000)
- Ejecutándola dos veces
~ Las esperas fijas son frágiles.
? ¿Qué conviene probar con E2E?
* Los recorridos críticos como registro y compra
- Cada función de utilidad
- Todos los estilos
~ Son lentas; se reservan para lo esencial.

# Depurar, linters y formateadores | 40 | calidad-buscar-el-commit-culpable
@objetivos
- Depurar con un método en lugar de adivinar
- Usar el depurador del navegador y de VS Code
- Automatizar el estilo con ESLint y Prettier
@explica
Depurar es un método, no suerte:
1. **Reproduce** el error de forma fiable.
2. **Reduce** el caso al mínimo que todavía falla.
3. **Formula una hipótesis** sobre la causa.
4. **Compruébala** mirando valores reales, no suponiendo.
5. **Corrige** y escribe una prueba que lo hubiera detectado.

El **depurador** detiene el programa en un **punto de interrupción** (*breakpoint*) y te deja ver variables y avanzar línea a línea. En el navegador está en la pestaña Sources; en VS Code, en Run and Debug. Es mucho más potente que llenar el código de `console.log`.

Para comparar con una versión que funcionaba, `git bisect` hace una búsqueda binaria en el historial hasta encontrar el commit que introdujo el error.

**ESLint** encuentra errores probables (variables sin usar, promesas sin esperar). **Prettier** formatea el código siempre igual. Configurados en el editor y en la integración continua, eliminan discusiones de estilo.
@sirve
Para encontrar errores en minutos en vez de horas y mantener un código uniforme.
@porque
Cambiar cosas al azar hasta que funciona deja errores escondidos y no enseña nada.
@como
Un punto de interrupción le pide al motor de JavaScript que pause la ejecución al llegar a esa línea. Los mapas de código fuente (*source maps*) relacionan el código compilado con el que escribiste.
@diario
Un médico no receta al azar: pregunta los síntomas (reproducir), pide análisis (comprobar) y descarta causas hasta encontrar la real.
@codigo js
function total(items) {
  debugger; ## Pausa aquí si las herramientas de desarrollo están abiertas.
  return items.reduce((s, i) => s + i.precio * i.cantidad, 0);
}
// npx eslint . ## Busca errores probables.
// npx prettier --write . ## Formatea todos los archivos.
// git bisect start; git bisect bad; git bisect good v1.2 ## Busca el commit que rompió algo.
@guiado
Vas a depurar con breakpoints.
- Abre una página tuya con un error de cálculo.
- En Sources, haz clic en el número de línea para poner un breakpoint.
- Repite la acción y mira los valores en el panel de variables.
- Avanza paso a paso hasta ver dónde el valor deja de ser el esperado.
@solo
Configura ESLint y Prettier en tu proyecto y corrige todo lo que encuentren.
@proyecto
Añade al flujo de integración continua lint, formato y pruebas, y documenta en el README cómo ejecutarlos.
@errores
- Cambiar código al azar :: Formula una hipótesis y compruébala.
- Dejar console.log por todas partes :: Usa el depurador y bórralos.
- Ignorar las advertencias del linter :: Corrígelas o desactiva esa regla con un motivo.
@terminos
- breakpoint :: punto de interrupción :: Línea donde se pausa la ejecución.
- debugger :: depurador :: Herramienta para inspeccionar un programa en ejecución.
- linter :: analizador estático :: Detecta errores probables sin ejecutar.
- formatter :: formateador :: Aplica un estilo uniforme.
@resumen
- Reproducir, reducir, suponer, comprobar y corregir.
- Breakpoints en lugar de console.log.
- Linter y formateador automáticos.
@recursos
- Chrome DevTools: Depurar JavaScript :: https://developer.chrome.com/docs/devtools/javascript
- ESLint :: https://eslint.org/docs/latest/use/getting-started
@quiz
? ¿Qué es lo primero al depurar?
* Reproducir el error de forma fiable
- Cambiar el código
- Reinstalar las dependencias
~ Sin reproducirlo no sabrás si lo arreglaste.
? ¿Qué hace git bisect?
* Busca el commit que introdujo un error
- Divide un archivo en dos
- Deshace el último commit
~ Hace una búsqueda binaria en el historial.
? ¿Qué herramienta da formato uniforme al código?
* Prettier
- ESLint
- Git
~ ESLint encuentra errores probables.

@examen
? ¿Qué hace git bisect?
* Busca con búsqueda binaria el commit que introdujo un error
- Divide una rama
- Fusiona dos ramas
~ Pocas pruebas para muchos commits.
? ¿Qué diferencia hay entre un linter y un formateador?
* El linter detecta problemas; el formateador solo cambia el estilo
- Son lo mismo
- El formateador ejecuta pruebas
~ ESLint y Prettier, por ejemplo.
? ¿Qué hace una prueba de extremo a extremo?
* Usa la aplicación como lo haría una persona en un navegador
- Prueba una función
- Comprueba los tipos
~ Playwright controla un navegador real.

=== linux-y-servidores
# La terminal de Linux en un servidor | 45 | devops-permisos-octales,devops-ruta-absoluta
@objetivos
- Moverte por un servidor Linux por SSH
- Gestionar archivos, permisos y procesos
- Leer registros para diagnosticar problemas
@explica
La mayoría de servidores usan **Linux**. Te conectas con **SSH** (`ssh usuario@servidor`), mejor con una **clave** que con contraseña.

Comandos esenciales:
- Navegar: `pwd`, `ls -la`, `cd`.
- Archivos: `cp`, `mv`, `rm`, `mkdir -p`, `cat`, `less`, `nano`.
- Buscar: `grep -r "texto" carpeta`, `find . -name "*.log"`.
- Procesos: `ps aux`, `top` o `htop`, `kill`.
- Servicios: `systemctl status nginx`, `journalctl -u nginx -f`.

Los **permisos** tienen tres grupos (dueño, grupo y otros) y tres permisos (lectura 4, escritura 2, ejecución 1). `chmod 640 archivo` da lectura y escritura al dueño, lectura al grupo y nada al resto. Las claves privadas deben ser `600`.

Usa un usuario normal y `sudo` solo cuando haga falta. Trabajar como `root` convierte un error tecleado en un desastre.
@sirve
Para desplegar, revisar y arreglar tu aplicación en un servidor real.
@porque
Los servidores no tienen interfaz gráfica: todo se hace por terminal, y suele hacerse con prisa cuando algo falla.
@como
En Linux «todo es un archivo»: la configuración está en `/etc`, los registros en `/var/log` y los programas instalados en `/usr`. `systemd` arranca los servicios y reinicia los que caen.
@diario
Administrar un edificio con un manojo de llaves (permisos): el portero entra a todas partes (root), cada vecino solo a su piso (usuario) y el buzón lo puede leer el cartero (grupo).
@codigo bash
ssh deploy@203.0.113.10 ## Conecta con un usuario sin privilegios.
sudo systemctl status miapi ## Estado del servicio de tu API.
journalctl -u miapi --since "10 min ago" ## Registros recientes del servicio.
grep -c " 500 " /var/log/nginx/access.log ## Cuenta respuestas 500.
chmod 600 ~/.ssh/id_ed25519 ## Solo el dueño lee la clave privada.
df -h ## Espacio libre en disco.
@guiado
Vas a practicar en una terminal Linux.
- Usa WSL en Windows, la terminal de macOS o un contenedor de Ubuntu.
- Crea una carpeta con tres archivos y lista sus permisos con ls -l.
- Cambia los permisos de uno a 600 y explica cada número.
- Busca una palabra en los tres con grep.
@solo
Escribe los comandos para averiguar por qué una API no responde: si el proceso existe, qué dicen sus registros y si queda espacio en disco.
@proyecto
Prepara una guía de diagnóstico de tu servidor con los diez comandos que usarías ante una caída.
@errores
- chmod 777 para que funcione :: Da solo los permisos necesarios.
- Trabajar siempre como root :: Usa un usuario normal y sudo.
- Entrar por SSH con contraseña :: Usa claves y desactiva el acceso por contraseña.
@terminos
- SSH :: shell seguro :: Conexión remota cifrada a un servidor.
- permissions :: permisos :: Quién puede leer, escribir o ejecutar.
- process :: proceso :: Programa en ejecución.
- daemon :: servicio :: Proceso que funciona en segundo plano.
@resumen
- SSH con claves y un usuario sin privilegios.
- Permisos mínimos: 600 para secretos.
- Registros y systemctl para diagnosticar.
@recursos
- Ubuntu: Tutorial de la línea de comandos :: https://ubuntu.com/tutorials/command-line-for-beginners
@quiz
? ¿Qué permisos debe tener una clave privada SSH?
* 600
- 777
- 644
~ Solo el dueño puede leerla y escribirla.
? ¿Qué comando muestra los registros de un servicio?
* journalctl -u servicio
- ls -la
- chmod
~ systemd guarda los registros de cada servicio.
? ¿Por qué no trabajar como root?
* Un error tecleado puede destruir el sistema
- Es más lento
- No deja usar SSH
~ El principio de mínimo privilegio.

# DNS, HTTPS y Nginx como proxy inverso | 45 | devops-registro-dns
@objetivos
- Apuntar un dominio a tu servidor con registros DNS
- Obtener un certificado HTTPS gratuito
- Configurar Nginx delante de tu aplicación
@explica
Para que `miapp.com` llegue a tu servidor, configuras registros **DNS** en tu proveedor de dominio:
- **A**: nombre a dirección IPv4.
- **AAAA**: nombre a dirección IPv6.
- **CNAME**: nombre a otro nombre (`www` a `miapp.com`).
- **TXT**: texto para verificaciones (correo, propiedad).

Los cambios tardan en propagarse según el **TTL** (tiempo que se guardan en caché).

**HTTPS** cifra la conexión y demuestra que el servidor es quien dice ser. Los certificados de **Let's Encrypt** son gratuitos y la herramienta **certbot** los obtiene y renueva solos.

**Nginx** se pone delante de tu aplicación como **proxy inverso**: recibe las conexiones en los puertos 80 y 443, termina el HTTPS, sirve archivos estáticos, comprime y reenvía el resto a tu API en `localhost:3000`. Tu aplicación nunca queda expuesta directamente.
@sirve
Para publicar tu aplicación con un dominio propio, cifrada y con un servidor web robusto delante.
@porque
Sin HTTPS las contraseñas viajan en texto plano y los navegadores marcan tu sitio como inseguro.
@como
Al configurar `proxy_pass`, Nginx abre una conexión a tu aplicación por cada petición y añade cabeceras como `X-Forwarded-For` con la IP real del visitante. Tu aplicación debe confiar en ellas solo si vienen del proxy.
@diario
El DNS es la guía telefónica; el certificado, el documento de identidad del local; Nginx, la recepción que recibe a todos y los dirige a la oficina correcta.
@codigo nginx
server {
  listen 443 ssl; ## HTTPS.
  server_name miapp.com;
  ssl_certificate /etc/letsencrypt/live/miapp.com/fullchain.pem; ## Certificado de Let's Encrypt.
  ssl_certificate_key /etc/letsencrypt/live/miapp.com/privkey.pem;
  location / {
    proxy_pass http://127.0.0.1:3000; ## Reenvía a tu aplicación.
    proxy_set_header Host $host; ## Conserva el dominio original.
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; ## IP real del visitante.
  }
}
@guiado
Vas a investigar un dominio real.
- Ejecuta nslookup o dig con un dominio que conozcas.
- Identifica los registros A y su TTL.
- Abre el sitio y mira el certificado en el candado del navegador.
- Anota quién lo emitió y cuándo caduca.
@solo
Escribe los registros DNS para que miapp.com y www.miapp.com lleguen al mismo servidor, y api.miapp.com a otro.
@proyecto
Publica tu proyecto en un servidor con dominio, HTTPS de Let's Encrypt renovado automáticamente y Nginx como proxy inverso.
@errores
- Exponer el puerto de la aplicación a Internet :: Escucha en 127.0.0.1 y deja que Nginx reciba.
- Olvidar la renovación del certificado :: Comprueba que certbot renueva solo.
- Confiar en X-Forwarded-For de cualquiera :: Solo si viene de tu proxy.
@terminos
- DNS record :: registro DNS :: Entrada que asocia un nombre con un destino.
- TTL :: tiempo de vida :: Cuánto se guarda en caché un registro.
- TLS certificate :: certificado TLS :: Prueba de identidad del servidor.
- reverse proxy :: proxy inverso :: Servidor que recibe y reenvía a otros.
@resumen
- Registros A, CNAME y TXT para tu dominio.
- HTTPS gratis con Let's Encrypt.
- Nginx delante; la app escucha solo en local.
@recursos
- Let's Encrypt: Cómo funciona :: https://letsencrypt.org/es/how-it-works/
- Nginx: Proxy inverso :: https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/
@quiz
? ¿Qué registro DNS apunta un nombre a una IPv4?
* A
- CNAME
- TXT
~ CNAME apunta a otro nombre.
? ¿Dónde debe escuchar tu aplicación detrás de Nginx?
* En 127.0.0.1
- En todas las interfaces públicas
- En el puerto 443
~ Solo Nginx queda expuesto.
? ¿Quién emite certificados HTTPS gratuitos?
* Let's Encrypt
- Nginx
- El proveedor de DNS
~ certbot los obtiene y renueva.

@examen
? ¿Qué significa el permiso 600?
* Solo el dueño puede leer y escribir
- Todos pueden leer
- Nadie puede leer
~ 6 = 4 + 2 para el dueño.
? ¿Qué hace un registro DNS de tipo A?
* Asocia un nombre a una dirección IPv4
- Asocia un alias a otro nombre
- Envía correo
~ CNAME es el alias.
? ¿Para qué sirve Nginx como proxy inverso?
* Recibe las peticiones y las reenvía a tu aplicación
- Compila JavaScript
- Guarda la base de datos
~ También gestiona HTTPS.

=== contenedores-y-ci-cd
# Imágenes Docker y Docker Compose | 50 | devops-orden-de-etapas,devops-capas-en-cache
@objetivos
- Escribir un Dockerfile eficiente con etapas múltiples
- Levantar aplicación y base de datos con Docker Compose
- Persistir datos con volúmenes
@explica
Una **imagen** es una plantilla inmutable con el sistema mínimo, tus dependencias y tu código. Un **contenedor** es una imagen en ejecución, aislada del resto. Así «funciona en mi máquina» funciona igual en el servidor.

El **Dockerfile** describe cómo construir la imagen. Cada instrucción crea una **capa** que se guarda en caché. Por eso se copian primero `package.json` y `package-lock.json` y se instalan las dependencias, y **después** el código: cambiar el código no obliga a reinstalar todo.

Las **etapas múltiples** (*multi-stage*) compilan en una etapa con herramientas y copian solo el resultado a una imagen final pequeña. La imagen final se ejecuta con un usuario sin privilegios.

**Docker Compose** describe varios servicios (API, base de datos, caché) en un `docker-compose.yml` y los arranca juntos. Los datos de la base van en un **volumen**, que sobrevive cuando el contenedor se borra.
@sirve
Para que cualquier persona o servidor ejecute tu aplicación con un solo comando, siempre igual.
@porque
Instalar a mano versiones concretas de Node, PostgreSQL y librerías en cada máquina produce diferencias imposibles de rastrear.
@como
Los contenedores usan funciones del núcleo de Linux: *namespaces* para aislar procesos, red y archivos, y *cgroups* para limitar CPU y memoria. No son máquinas virtuales: comparten el núcleo del sistema.
@diario
Un contenedor de transporte marítimo: da igual qué lleve dentro, todos los barcos y grúas lo mueven igual.
@codigo dockerfile
FROM node:24-slim AS build ## Etapa de compilación.
WORKDIR /app
COPY package*.json ./ ## Primero solo las dependencias: capa en caché.
RUN npm ci
COPY . . ## Después el código.
RUN npm run build
FROM node:24-slim ## Etapa final, pequeña.
WORKDIR /app
COPY --from=build --chown=node:node /app/dist ./dist ## Solo el resultado.
COPY --from=build --chown=node:node /app/node_modules ./node_modules
USER node ## Sin privilegios.
CMD ["node", "dist/server.js"]
@guiado
Vas a contenerizar una API.
- Escribe el Dockerfile anterior adaptado a tu proyecto.
- Construye con docker build -t miapi . y mide el tiempo.
- Cambia una línea de código y vuelve a construir: observa qué capas se reutilizan.
- Añade un docker-compose.yml con la API y PostgreSQL con un volumen.
@solo
Explica por qué copiar todo el código antes de npm ci hace que cada cambio reinstale las dependencias.
@proyecto
Haz que tu proyecto completo arranque con docker compose up, con base de datos persistente y variables en un .env.
@errores
- COPY . . antes de instalar dependencias :: Copia primero package*.json.
- Ejecutar el contenedor como root :: Usa USER con un usuario normal.
- Guardar datos de la base dentro del contenedor :: Usa un volumen.
@terminos
- image :: imagen :: Plantilla inmutable de un contenedor.
- container :: contenedor :: Imagen en ejecución aislada.
- layer :: capa :: Resultado guardado de cada instrucción.
- volume :: volumen :: Almacenamiento que sobrevive al contenedor.
@resumen
- Dependencias antes que código para aprovechar la caché.
- Etapas múltiples para imágenes pequeñas.
- Compose para varios servicios; volúmenes para datos.
@recursos
- Docker: Buenas prácticas de Dockerfile :: https://docs.docker.com/build/building/best-practices/
@quiz
? ¿Por qué copiar package.json antes que el código?
* Para reutilizar la capa de dependencias en caché
- Porque Docker lo exige
- Para que la imagen sea más segura
~ Cambiar el código no reinstala todo.
? ¿Dónde deben guardarse los datos de PostgreSQL?
* En un volumen
- Dentro del contenedor
- En la imagen
~ Sobrevive al borrar el contenedor.
? ¿Qué ventaja tienen las etapas múltiples?
* La imagen final solo contiene lo necesario para ejecutar
- Compilan más rápido
- Permiten usar Windows
~ Menos tamaño y menos superficie de ataque.

# Integración y despliegue continuos con GitHub Actions | 50 | devops-condicion-del-pipeline
@objetivos
- Ejecutar pruebas automáticamente en cada push y pull request
- Proteger secretos en la integración continua
- Desplegar solo cuando todo está en verde
@explica
La **integración continua** (*CI*) ejecuta automáticamente instalación, lint, pruebas y compilación en cada push y en cada PR. Si algo falla, el PR no se fusiona.

El **despliegue continuo** (*CD*) publica la aplicación cuando un cambio llega a `main` y la CI pasó.

En **GitHub Actions** un *workflow* es un archivo YAML en `.github/workflows`. Tiene **disparadores** (`on: push`), **trabajos** (`jobs`) que corren en máquinas limpias y **pasos** (`steps`) que ejecutan comandos o acciones reutilizables.

Buenas prácticas:
- Usar `npm ci` y caché de dependencias.
- Levantar servicios como PostgreSQL con `services` para las pruebas de integración.
- Guardar credenciales en **Secrets** del repositorio; nunca en el YAML.
- Dar al flujo los **permisos mínimos** (`permissions: contents: read`).
- Hacer el despliegue un trabajo aparte que **depende** (`needs`) de las pruebas.
@sirve
Para que ningún error obvio llegue a producción y desplegar sea aburrido y frecuente.
@porque
Desplegar a mano, una vez al mes, con una lista de pasos de memoria, produce caídas. Automatizarlo lo hace repetible.
@como
GitHub crea una máquina virtual nueva para cada trabajo, descarga tu repositorio y ejecuta los pasos en orden. Los secretos se inyectan como variables de entorno y se ocultan en los registros.
@diario
Una línea de producción con controles de calidad automáticos: cada pieza pasa por las mismas pruebas y solo sale de fábrica si las supera todas.
@codigo yaml
name: CI
on: { push: { branches: [main] }, pull_request: {} } ## Cuándo se ejecuta.
permissions: { contents: read } ## Permisos mínimos.
jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5 ## Descarga el código.
      - uses: actions/setup-node@v5
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm test
  desplegar:
    needs: pruebas ## Solo si las pruebas pasan.
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - run: curl -fsS -X POST "${{ secrets.URL_DE_DESPLIEGUE }}" ## Secreto guardado en GitHub.
@guiado
Vas a crear tu primer workflow.
- Crea .github/workflows/ci.yml con checkout, setup-node, npm ci y npm test.
- Haz push y mira la pestaña Actions.
- Rompe una prueba a propósito en una rama y abre un PR.
- Comprueba que el PR muestra el fallo y corrígelo.
@solo
Añade al workflow un trabajo de lint que corra en paralelo con las pruebas.
@proyecto
Configura CI con lint, pruebas con PostgreSQL y compilación, y un despliegue automático a tu servidor o plataforma cuando main pase.
@errores
- Escribir claves en el YAML :: Usa Secrets.
- Desplegar aunque fallen las pruebas :: Usa needs entre trabajos.
- Permisos por defecto amplios :: Declara permissions mínimos.
@terminos
- continuous integration :: integración continua :: Verificación automática de cada cambio.
- continuous deployment :: despliegue continuo :: Publicación automática tras verificar.
- workflow :: flujo de trabajo :: Automatización definida en YAML.
- secret :: secreto :: Credencial cifrada que usa el flujo.
@resumen
- CI en cada push y PR.
- Secretos en Secrets y permisos mínimos.
- El despliegue depende de que las pruebas pasen.
@recursos
- GitHub Actions: Inicio rápido :: https://docs.github.com/es/actions/get-started/quickstart
@quiz
? ¿Dónde se guarda la clave de despliegue?
* En los Secrets del repositorio
- En el archivo YAML
- En el README
~ Se cifran y se ocultan en los registros.
? ¿Cómo haces que el despliegue espere a las pruebas?
* Con needs en el trabajo de despliegue
- Poniéndolo primero
- Con un comentario
~ needs declara la dependencia.
? ¿Cuándo debe ejecutarse la integración continua?
* En cada push y pull request
- Una vez al mes
- Solo antes de vacaciones
~ Cuanto antes se detecta un error, más barato es.

@examen
? ¿Por qué se copia package.json antes que el resto del código en un Dockerfile?
* Para reutilizar la capa de dependencias en caché
- Porque Docker lo exige
- Para ocultar el código
~ Cambia el código, no las dependencias.
? ¿Qué orquesta Docker Compose?
* Varios contenedores con su red y volúmenes
- Las ramas de Git
- Los commits
~ Por ejemplo, API y base de datos.
? ¿Cuándo debe desplegar un pipeline?
* Cuando pasan las pruebas en la rama principal
- En cada commit de cualquier rama
- Nunca automáticamente
~ Las pruebas protegen producción.

=== nube
# Plataformas para desplegar: PaaS, contenedores y estáticos | 40 | nube-elegir-plataforma
@objetivos
- Distinguir IaaS, PaaS y serverless
- Elegir dónde desplegar el frontend, el backend y la base de datos
- Estimar costes y evitar sorpresas
@explica
Hay varios niveles de servicio en la nube:
- **IaaS** (*Infrastructure as a Service*): alquilas máquinas virtuales y lo gestionas todo (AWS EC2, Azure VMs, Google Compute Engine). Máximo control, máximo trabajo.
- **PaaS** (*Platform as a Service*): subes tu código o tu contenedor y la plataforma lo ejecuta, escala y reinicia (Render, Railway, Fly.io, Heroku).
- **Serverless**: funciones que se ejecutan por petición y se cobran por uso (AWS Lambda, funciones de Vercel o Netlify).
- **Hosting estático**: solo archivos HTML, CSS y JS servidos desde una red de distribución (Vercel, Netlify, Cloudflare Pages).

Una combinación habitual para empezar: frontend en hosting estático, API en un PaaS y base de datos **gestionada** (con copias automáticas) del mismo proveedor o uno especializado (Neon, Supabase).

Antes de desplegar, revisa: precio con tu tráfico esperado, **límites del plan gratuito** (muchos «duermen» la aplicación), región cercana a tus usuarios y alertas de facturación.
@sirve
Para publicar tu proyecto sin gestionar servidores y sin pagar más de lo necesario.
@porque
Administrar máquinas propias exige parches de seguridad, copias y vigilancia. Las plataformas lo asumen a cambio de menos control.
@como
Un PaaS detecta tu proyecto (o usa tu Dockerfile), lo construye, lo ejecuta en contenedores y pone un balanceador delante con HTTPS. Al desplegar una versión nueva, arranca los contenedores nuevos antes de apagar los viejos.
@diario
Vivienda: comprar el terreno y construir (IaaS), alquilar un piso amueblado (PaaS) o pagar un hotel solo las noches que duermes (serverless).
@codigo text
Frontend (React compilado) -> Vercel o Netlify ## Archivos estáticos en una CDN.
API (Node + Express) -> Render o Railway con Dockerfile ## PaaS con contenedores.
Base de datos -> PostgreSQL gestionado con copias diarias ## No en el mismo contenedor que la API.
Variables -> panel del proveedor (DATABASE_URL, WEB_ORIGIN) ## Nunca en el repositorio.
Alertas -> aviso de facturación al llegar a 10 dólares ## Evita sorpresas.
@guiado
Vas a desplegar un frontend estático.
- Compila tu proyecto de React con npm run build.
- Crea una cuenta en una plataforma de hosting estático.
- Conecta tu repositorio y elige la carpeta dist.
- Haz un cambio, súbelo y comprueba que se publica solo.
@solo
Compara el plan gratuito de tres plataformas para una API: límites de horas, si se duerme, base de datos incluida y precio del primer plan de pago.
@proyecto
Despliega tu proyecto Full-Stack: frontend estático, API en un PaaS y PostgreSQL gestionado, con dominio y alertas de facturación.
@errores
- Elegir IaaS para un primer proyecto :: Empieza con un PaaS.
- Base de datos en el mismo contenedor que la API :: Usa una base gestionada con copias.
- No configurar alertas de facturación :: Configúralas el primer día.
@terminos
- IaaS :: infraestructura como servicio :: Alquiler de máquinas virtuales.
- PaaS :: plataforma como servicio :: La plataforma ejecuta tu código.
- serverless :: sin servidor :: Funciones cobradas por ejecución.
- managed database :: base de datos gestionada :: Base que el proveedor mantiene y respalda.
@resumen
- IaaS da control; PaaS da comodidad; serverless cobra por uso.
- Frontend estático, API en PaaS y base gestionada.
- Revisa límites y configura alertas de facturación.
@recursos
- Render: Documentación :: https://render.com/docs
- Vercel: Documentación :: https://vercel.com/docs
@quiz
? ¿Qué modelo te da más control y más trabajo?
* IaaS
- PaaS
- Hosting estático
~ Gestionas todo el sistema.
? ¿Dónde va bien un frontend de React compilado?
* En un hosting estático con CDN
- En una máquina virtual dedicada
- Dentro de la base de datos
~ Son solo archivos.
? ¿Qué configuras el primer día en un proveedor de nube?
* Alertas de facturación
- Diez servidores
- Acceso público a la base
~ Evitan cargos inesperados.

# Monitoreo, alertas y copias de seguridad | 40 | nube-ventana-de-alertas,nube-retencion-de-copias
@objetivos
- Medir la salud de una aplicación con métricas, registros y trazas
- Configurar alertas que avisen de problemas reales
- Planificar copias de seguridad y probarlas
@explica
**Observabilidad** es poder responder «¿qué está pasando?» sin desplegar código nuevo. Tiene tres pilares:
- **Métricas**: números en el tiempo (peticiones por minuto, latencia, uso de memoria, errores).
- **Registros**: eventos detallados.
- **Trazas**: el recorrido de una petición por varios servicios.

Una **comprobación de salud** (`/health`) permite al proveedor saber si tu app vive. Un servicio de **monitoreo externo** la consulta cada minuto desde fuera.

Las **alertas** deben avisar de síntomas que afectan a usuarios (tasa de errores alta, latencia alta, sitio caído) durante un tiempo, no de cada pico aislado. Demasiadas alertas se acaban ignorando.

**Copias de seguridad**: regla **3-2-1**: tres copias, en dos soportes distintos, una fuera del sitio. Define cuántos datos puedes perder (**RPO**) y cuánto puedes tardar en volver (**RTO**). Y lo más olvidado: **prueba la restauración**. Una copia que nunca se restauró no es una copia.
@sirve
Para enterarte de un problema antes que tus usuarios y recuperarte de un desastre.
@porque
Todos los sistemas fallan alguna vez. La diferencia está en cuánto tardas en saberlo y en recuperarte.
@como
Las métricas se recogen cada pocos segundos y se guardan como series temporales. Una regla de alerta evalúa una condición sobre una ventana, por ejemplo «más del 5 % de errores durante 5 minutos», y notifica por correo o chat.
@diario
El tablero de un coche (métricas), la caja negra de un avión (registros) y la rueda de repuesto que compruebas antes de un viaje largo (copias probadas).
@codigo bash
curl -fsS https://miapp.com/api/health ## Comprobación de salud.
pg_dump --format=custom "$DATABASE_URL" > copia-$(date +%F).dump ## Copia de la base de datos.
pg_restore --clean --dbname "$DB_DE_PRUEBA" copia-2026-12-01.dump ## Prueba de restauración en otra base.
@guiado
Vas a configurar un monitoreo básico.
- Crea una ruta /health que compruebe la conexión a la base de datos.
- Regístrala en un servicio de monitoreo externo gratuito.
- Configura una alerta por correo si falla dos veces seguidas.
- Apaga la base de datos y comprueba que llega el aviso.
@solo
Define el RPO y el RTO de tu proyecto y diseña un plan de copias que los cumpla.
@proyecto
Automatiza una copia diaria de tu base de datos a un almacenamiento externo, con retención de 14 días y una restauración de prueba mensual documentada.
@errores
- Alertar por cada error aislado :: Alerta por tasas sostenidas.
- Copias en el mismo servidor que la base :: Guarda una copia fuera.
- No probar la restauración :: Restaura periódicamente en una base de prueba.
@terminos
- observability :: observabilidad :: Capacidad de entender el estado interno.
- health check :: comprobación de salud :: Ruta que indica si la app funciona.
- RPO :: objetivo de punto de recuperación :: Cuántos datos puedes perder.
- RTO :: objetivo de tiempo de recuperación :: Cuánto puedes tardar en volver.
@resumen
- Métricas, registros y trazas.
- Alertas por síntomas sostenidos.
- Copias 3-2-1 y restauraciones probadas.
@recursos
- Google SRE: Monitoreo de sistemas distribuidos :: https://sre.google/sre-book/monitoring-distributed-systems/
- PostgreSQL: Copias de seguridad :: https://www.postgresql.org/docs/current/backup.html
@quiz
? ¿Cuándo es útil una copia de seguridad?
* Cuando se ha probado su restauración
- Cuando ocupa mucho
- Siempre, aunque no se haya probado
~ Muchas copias fallan al restaurarlas.
? ¿Qué alerta es mejor?
* Más del 5 % de errores durante 5 minutos
- Cualquier error aislado
- Uso de CPU por encima del 10 %
~ Avisa de síntomas reales y sostenidos.
? ¿Qué mide el RPO?
* Cuántos datos puedes permitirte perder
- Cuánto tarda la página en cargar
- Cuántos usuarios tienes
~ El RTO mide el tiempo de recuperación.

@examen
? ¿Dónde se despliega un frontend estático?
* En un hosting estático o CDN
- En una máquina virtual con base de datos
- En la base de datos
~ No necesita servidor propio.
? ¿Cuándo debe saltar una alerta?
* Cuando un problema se mantiene, no por un pico aislado
- En cada error
- Nunca de noche
~ Evita la fatiga de alertas.
? ¿Qué falta si nunca pruebas a restaurar una copia?
* Saber si la copia sirve
- Nada
- Espacio en disco
~ Una copia no probada no es una copia.
