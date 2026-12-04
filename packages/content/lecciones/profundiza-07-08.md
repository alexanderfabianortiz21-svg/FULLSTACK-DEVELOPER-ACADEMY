=== componentes-y-estado
# Props, composición y listas con claves | 45 | react-renderizar-elementos,react-claves-de-lista
@objetivos
- Pasar datos de un componente padre a uno hijo con props
- Componer interfaces con componentes pequeños y children
- Renderizar listas con claves estables
@explica
Un componente de React es una **función que recibe datos y devuelve interfaz**. Esos datos de entrada son las **props** (*properties*). Las props son de solo lectura: el hijo las usa, pero no las cambia.

La **composición** consiste en construir pantallas grandes uniendo piezas pequeñas. Un `Card` no necesita saber qué lleva dentro: recibe lo que va en su interior en la prop especial `children`.

Para mostrar una lista transformas un arreglo de datos en un arreglo de elementos con `map`. Cada elemento necesita una **clave** (`key`) única y estable, normalmente el `id` del dato. React la usa para saber qué elemento cambió, cuál se movió y cuál se borró.

Usar el índice del arreglo como clave parece funcionar, pero si la lista se reordena o se borra un elemento, React confunde los elementos: un campo de texto puede quedarse con el valor de otra fila.
@sirve
Para reutilizar piezas de interfaz y mostrar datos que vienen de una API sin repetir código.
@porque
Las interfaces se repiten: tarjetas, filas, botones. Describirlas como funciones con entradas evita copiar y pegar y hace que un cambio se aplique en todas partes.
@como
Cuando cambia el estado, React vuelve a ejecutar los componentes afectados y obtiene una nueva descripción de la interfaz. Compara la nueva con la anterior (*reconciliation*) y solo toca en el DOM lo que cambió. Las claves le permiten emparejar los elementos de una lista entre una descripción y la siguiente.
@diario
Una tarjeta de cumpleaños de plantilla: el diseño es el mismo (componente) y solo cambian el nombre y el mensaje (props). Si tienes una pila de tarjetas, el nombre escrito en cada sobre (clave) evita entregar la de Ana a Luis.
@codigo jsx
function Tarjeta({ titulo, children }) { ## Recibe props; children es lo que va entre las etiquetas.
  return <section className="tarjeta"><h2>{titulo}</h2>{children}</section>; ## Devuelve la estructura común.
}
function Tareas({ lista }) { ## Otro componente que recibe un arreglo.
  return <ul>{lista.map((t) => <li key={t.id}>{t.texto}</li>)}</ul>; ## Cada elemento con una clave estable.
}
export function App() {
  const lista = [{ id: 1, texto: "Estudiar" }, { id: 2, texto: "Practicar" }];
  return <Tarjeta titulo="Hoy"><Tareas lista={lista} /></Tarjeta>; ## Composición: un componente dentro de otro.
}
@guiado
Vas a dividir una pantalla en componentes.
- Dibuja en papel una lista de productos con título, precio y botón.
- Marca con un recuadro cada parte que se repite: esa es un componente.
- Escribe qué datos necesita cada recuadro: esas son sus props.
- Decide qué campo identifica a cada producto: esa es la clave.
@solo
Crea un componente `Producto` que reciba nombre y precio, y un componente `Catalogo` que reciba un arreglo y muestre un `Producto` por elemento.
@proyecto
Una página de perfil compuesta por `Avatar`, `Datos` y `ListaDeHabilidades`, con los datos en un único objeto.
@errores
- Usar el índice como clave en listas que cambian :: Usa un identificador del propio dato.
- Modificar una prop dentro del hijo :: Las props son de solo lectura; pide al padre que cambie el dato.
- Olvidar devolver en map con llaves :: Con llaves necesitas return; con paréntesis el retorno es implícito.
@terminos
- props :: propiedades :: Datos que un componente recibe de su padre.
- children :: hijos :: Contenido escrito entre las etiquetas de un componente.
- key :: clave :: Identificador estable de cada elemento de una lista.
- reconciliation :: reconciliación :: Comparación que hace React para actualizar el DOM.
@resumen
- Un componente es una función de props a interfaz.
- Compón piezas pequeñas en lugar de escribir pantallas enormes.
- Toda lista necesita claves únicas y estables.
@recursos
- React: Renderizar listas :: https://es.react.dev/learn/rendering-lists
- React: Pasar props a un componente :: https://es.react.dev/learn/passing-props-to-a-component
@quiz
? ¿Quién puede cambiar el valor de una prop?
* El componente padre que la envía
- El componente hijo que la recibe
- Cualquier componente
~ Las props fluyen de padre a hijo y son de solo lectura para el hijo.
? ¿Qué clave conviene usar en una lista de usuarios?
* El id de cada usuario
- El índice del arreglo
- Un número aleatorio en cada render
~ Debe ser única y no cambiar entre renders.
? ¿Qué contiene la prop children?
* Lo que se escribe entre la etiqueta de apertura y la de cierre
- Todos los componentes de la aplicación
- Los componentes que importa el archivo
~ Permite que un componente envuelva contenido que no conoce.

# Estado, eventos y levantar el estado | 45
@objetivos
- Guardar datos que cambian con useState
- Responder a eventos del usuario
- Compartir estado entre componentes hermanos
@explica
El **estado** son los datos que cambian mientras la persona usa la página: el texto de un campo, si un menú está abierto, la lista del carrito. Se declara con `useState`, que devuelve el valor actual y una función para cambiarlo.

Nunca se modifica el estado directamente. Si el estado es un arreglo u objeto, se crea uno **nuevo** con los cambios (inmutabilidad). React detecta el cambio comparando referencias: si mutas el mismo arreglo, no se entera.

Los **eventos** (`onClick`, `onChange`, `onSubmit`) reciben una función, no el resultado de llamarla: `onClick={sumar}` y no `onClick={sumar()}`.

Cuando dos componentes hermanos necesitan el mismo dato, se **levanta el estado** al padre común: el padre guarda el dato y lo pasa por props, junto con la función para cambiarlo.
@sirve
Para que la interfaz reaccione a lo que hace la persona sin recargar la página.
@porque
Antes se modificaba el DOM a mano y era fácil que la pantalla y los datos quedaran desincronizados. Con estado, la interfaz siempre se calcula a partir de los datos.
@como
Al llamar a la función de cambio, React programa un nuevo render del componente. En ese render, `useState` devuelve el valor nuevo. Varias actualizaciones seguidas se agrupan en un solo render (*batching*); si el nuevo valor depende del anterior, usa la forma con función: `setN((n) => n + 1)`.
@diario
El marcador de un partido: el número cambia (estado), lo cambia quien anota (evento) y lo ven ambos equipos porque está en un solo tablero central (estado levantado), no en una libreta de cada jugador.
@codigo jsx
import { useState } from "react";
export function Carrito() {
  const [items, setItems] = useState([]); ## Estado inicial: arreglo vacío.
  const agregar = (p) => setItems((prev) => [...prev, p]); ## Nuevo arreglo, sin mutar el anterior.
  const quitar = (id) => setItems((prev) => prev.filter((p) => p.id !== id)); ## filter también crea uno nuevo.
  return <Lista items={items} onQuitar={quitar} onAgregar={agregar} />; ## El padre pasa datos y funciones.
}
@guiado
Construye un contador con dos botones.
- Declara const [n, setN] = useState(0).
- Muestra n en un párrafo.
- Añade un botón que llame a setN((x) => x + 1).
- Añade otro que reste, pero que nunca baje de cero.
@solo
Haz un formulario controlado con un campo de texto y un botón que agregue el texto a una lista mostrada debajo.
@proyecto
Una lista de compras con dos componentes hermanos: el formulario para agregar y la lista con botón de borrar, compartiendo el estado en el padre.
@errores
- items.push(x) seguido de setItems(items) :: Crea un arreglo nuevo con [...items, x].
- onClick={borrar(id)} :: Pasa una función: onClick={() => borrar(id)}.
- Copiar una prop en el estado y esperar que se actualice :: Usa la prop directamente o levanta el estado.
@terminos
- state :: estado :: Datos que cambian y provocan un nuevo render.
- event handler :: manejador de eventos :: Función que responde a una acción del usuario.
- lifting state up :: levantar el estado :: Mover el estado al padre común.
- immutability :: inmutabilidad :: Crear valores nuevos en lugar de modificar los existentes.
@resumen
- useState guarda datos que cambian.
- Actualiza con valores nuevos, nunca mutando.
- Comparte estado moviéndolo al padre común.
@recursos
- React: El estado, la memoria de un componente :: https://es.react.dev/learn/state-a-components-memory
- React: Compartir estado entre componentes :: https://es.react.dev/learn/sharing-state-between-components
@quiz
? ¿Cuál es la forma correcta de agregar un elemento a un estado arreglo?
* setItems([...items, nuevo])
- items.push(nuevo)
- items = [...items, nuevo]
~ Se crea un arreglo nuevo para que React detecte el cambio.
? Dos componentes hermanos necesitan el mismo dato. ¿Dónde va el estado?
* En su padre común
- Duplicado en cada hermano
- En una variable global
~ El padre lo pasa a ambos por props.
? ¿Qué escribe un manejador de clic correctamente?
* onClick={() => borrar(id)}
- onClick={borrar(id)}
- onClick="borrar(id)"
~ Se pasa una función que se ejecutará al hacer clic.

@examen
? ¿Para qué sirve key en una lista de React?
* Para identificar cada elemento entre renders
- Para darle estilo
- Para ordenar la lista
~ Con claves estables React no confunde elementos.
? Dos componentes hermanos necesitan el mismo dato. ¿Dónde va el estado?
* En el padre común más cercano
- Duplicado en ambos
- En una variable global
~ Levantar el estado mantiene una sola fuente de verdad.
? ¿Qué es children?
* Lo que se escribe entre las etiquetas de un componente
- Un hook
- La lista de componentes hijos del DOM
~ Permite componer componentes como envoltorios.

=== hooks-y-formularios
# useEffect, useRef y hooks propios | 50 | react-usestate-en-miniatura
@objetivos
- Sincronizar un componente con un sistema externo usando useEffect
- Escribir el arreglo de dependencias correcto y la función de limpieza
- Extraer lógica repetida a un hook propio
@explica
`useEffect` sirve para **sincronizar** el componente con algo que está fuera de React: una petición a una API, un temporizador, una suscripción, el título de la pestaña. No es para calcular datos: lo que se puede calcular durante el render se calcula durante el render.

El **arreglo de dependencias** dice cuándo volver a ejecutar el efecto: cuando cambia alguno de los valores que el efecto usa. Si está vacío, se ejecuta al montar. Si omites una dependencia, el efecto trabaja con valores viejos.

La **función de limpieza** (lo que devuelve el efecto) deshace lo que hizo: cancela el temporizador, la suscripción o la petición. React la ejecuta antes de repetir el efecto y al desmontar el componente.

`useRef` guarda un valor que no provoca render al cambiar, o una referencia a un elemento del DOM, por ejemplo para darle el foco.

Un **hook propio** es una función que empieza por `use` y llama a otros hooks. Sirve para reutilizar lógica con estado, no interfaz.
@sirve
Para cargar datos, conectar con el navegador y no repetir la misma lógica en diez componentes.
@porque
Los efectos sin control producen bucles infinitos, peticiones duplicadas y fugas de memoria. Declarar dependencias y limpieza hace explícito cuándo empieza y termina cada sincronización.
@como
React ejecuta los efectos después de pintar la pantalla. En desarrollo, con StrictMode, monta, desmonta y vuelve a montar cada componente una vez para que descubras si te falta la limpieza.
@diario
Encender la calefacción al entrar a una habitación (efecto) y apagarla al salir (limpieza). Si cambias de habitación, primero apagas la anterior y luego enciendes la nueva.
@codigo jsx
import { useEffect, useState } from "react";
export function useDatos(url) { ## Hook propio: empieza por use.
  const [datos, setDatos] = useState(null);
  useEffect(() => {
    const control = new AbortController(); ## Permite cancelar la petición.
    fetch(url, { signal: control.signal }).then((r) => r.json()).then(setDatos).catch(() => {}); ## Pide los datos.
    return () => control.abort(); ## Limpieza: cancela si cambia la url o se desmonta.
  }, [url]); ## Se repite solo cuando cambia la url.
  return datos;
}
@guiado
Vas a mostrar un reloj que se actualiza cada segundo.
- Guarda la hora en un estado.
- En un efecto crea un setInterval que actualice la hora.
- Devuelve una función que llame a clearInterval.
- Comprueba que al ocultar el reloj el intervalo se detiene.
@solo
Crea un hook useAnchoDeVentana que devuelva el ancho actual y se actualice al redimensionar, quitando el oyente en la limpieza.
@proyecto
Un buscador que consulte una API pública mientras escribes, cancelando la petición anterior en cada tecla.
@errores
- Efecto sin arreglo de dependencias que cambia estado :: Provoca un bucle; declara las dependencias.
- Olvidar la limpieza de un intervalo :: El intervalo sigue vivo tras desmontar el componente.
- Usar un efecto para calcular un dato derivado :: Calcúlalo directamente en el render.
@terminos
- side effect :: efecto secundario :: Acción que afecta algo fuera del componente.
- dependency array :: arreglo de dependencias :: Valores que, al cambiar, repiten el efecto.
- cleanup :: limpieza :: Función que deshace el efecto.
- custom hook :: hook propio :: Función reutilizable que usa otros hooks.
@resumen
- useEffect sincroniza con sistemas externos.
- Declara todas las dependencias y limpia lo que creas.
- Extrae lógica repetida a hooks propios.
@recursos
- React: Sincronizar con efectos :: https://es.react.dev/learn/synchronizing-with-effects
- React: Quizás no necesites un efecto :: https://es.react.dev/learn/you-might-not-need-an-effect
@quiz
? ¿Para qué sirve la función que devuelve un efecto?
* Para deshacer lo que hizo el efecto
- Para devolver datos al componente
- Para repetir el efecto
~ Se ejecuta antes del siguiente efecto y al desmontar.
? ¿Cuándo se vuelve a ejecutar un efecto con [url]?
* Cuando cambia url
- En cada render
- Nunca
~ Las dependencias controlan la repetición.
? Un nombre válido para un hook propio es…
* useCarrito
- carritoHook
- Carrito
~ Debe empezar por use para que React aplique sus reglas.

# Formularios con validación y contexto | 50 | react-reducer-de-formulario
@objetivos
- Construir formularios controlados con mensajes de error accesibles
- Validar datos con un esquema
- Compartir datos globales con useContext
@explica
Un formulario **controlado** guarda el valor de cada campo en el estado. Así puedes validar mientras se escribe, desactivar el botón o mostrar errores junto al campo.

La validación en el navegador mejora la experiencia, pero **no protege nada**: cualquiera puede enviar datos sin usar tu formulario. El servidor siempre vuelve a validar. Por eso conviene describir las reglas una sola vez en un **esquema** (por ejemplo con Zod) y usarlo en ambos lados.

Para formularios grandes, librerías como React Hook Form evitan un render por tecla y se integran con Zod.

Un error accesible está unido a su campo con `aria-describedby` y el campo se marca con `aria-invalid`. Así un lector de pantalla lo anuncia.

`useContext` comparte un valor con todo el árbol sin pasarlo por props en cada nivel (*prop drilling*). Úsalo para datos realmente globales, como el tema o la sesión.
@sirve
Para recoger datos correctos y que las personas entiendan qué deben corregir.
@porque
Los errores de validación genéricos («formulario inválido») frustran. Mostrar el problema junto al campo, con una solución, reduce abandonos.
@como
Zod recorre el objeto y devuelve los datos tipados o una lista de errores con la ruta del campo. Con esos errores llenas un objeto `{campo: mensaje}` y lo muestras junto a cada entrada.
@diario
Un formulario de la oficina de correos: la empleada te señala la casilla mal llena (error junto al campo) y, aunque la revises en casa, ella vuelve a comprobarla en la ventanilla (validación en el servidor).
@codigo jsx
import { z } from "zod";
const Registro = z.object({ ## Las reglas, escritas una sola vez.
  email: z.email("Escribe un correo válido"),
  clave: z.string().min(10, "Usa al menos 10 caracteres"),
});
function validar(datos) {
  const r = Registro.safeParse(datos); ## No lanza error: devuelve éxito o problemas.
  return r.success ? {} : Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message])); ## {campo: mensaje}
}
@guiado
Vas a añadir validación a un registro.
- Crea el esquema con email y contraseña.
- Al enviar, valida y guarda los errores en un estado.
- Muestra cada error debajo de su campo con un id.
- Une campo y error con aria-describedby y marca aria-invalid.
@solo
Agrega un campo de confirmación de contraseña y una regla que compruebe que ambas coinciden.
@proyecto
Un formulario de pedido en varios pasos que guarde el progreso en un contexto y valide cada paso antes de avanzar.
@errores
- Validar solo en el navegador :: El servidor debe validar de nuevo siempre.
- Mostrar todos los errores arriba del formulario :: Muéstralos junto a cada campo.
- Usar contexto para todo el estado :: Cualquier cambio vuelve a renderizar a todos los consumidores.
@terminos
- controlled input :: campo controlado :: Campo cuyo valor vive en el estado.
- schema :: esquema :: Descripción de la forma y reglas de los datos.
- prop drilling :: perforación de props :: Pasar una prop por muchos niveles que no la usan.
- context :: contexto :: Valor compartido con todo un subárbol.
@resumen
- Valida en el navegador por comodidad y en el servidor por seguridad.
- Errores concretos, junto al campo y accesibles.
- Contexto solo para datos globales.
@recursos
- Zod: documentación :: https://zod.dev
- React: Pasar datos en profundidad con contexto :: https://es.react.dev/learn/passing-data-deeply-with-context
@quiz
? ¿Por qué el servidor valida aunque el formulario ya lo haga?
* Porque se pueden enviar datos sin usar el formulario
- Porque el navegador valida mal
- No hace falta
~ El cliente no es de confianza.
? ¿Qué atributo une un campo con su mensaje de error?
* aria-describedby
- alt
- name
~ El lector de pantalla lee el texto referido.
? ¿Cuándo conviene useContext?
* Para datos que usa casi toda la aplicación, como la sesión
- Para cada campo de un formulario
- Para evitar escribir componentes
~ Cada cambio renderiza a todos sus consumidores.

@examen
? ¿Qué guarda useRef sin provocar un nuevo render?
* Un valor mutable o una referencia al DOM
- El estado del formulario
- Una petición
~ Cambiar ref.current no vuelve a renderizar.
? ¿Qué es un hook propio?
* Una función que empieza por use y combina otros hooks
- Un componente sin JSX
- Un plugin de Vite
~ Reutiliza lógica con estado.
? ¿Para qué sirve el contexto?
* Para pasar datos a muchos componentes sin pasar props por cada nivel
- Para guardar en el servidor
- Para validar formularios
~ Evita la perforación de props.

=== aplicaciones-react
# Rutas, datos remotos y estados de carga | 50 | react-emparejar-ruta,react-estado-de-una-peticion
@objetivos
- Organizar una aplicación en páginas con React Router
- Leer parámetros de la URL
- Mostrar carga, error y vacío al consumir una API
@explica
Una aplicación de una sola página (*SPA*) cambia de pantalla sin recargar. **React Router** relaciona cada ruta con un componente: `/productos` muestra la lista y `/producto/:id` el detalle, donde `:id` es un **parámetro** que lees con `useParams`.

Los **enlaces** se hacen con `Link`, no con `<a>`, para no recargar la página. Las rutas protegidas comprueban la sesión y redirigen al inicio de sesión.

Toda petición tiene cuatro estados que la interfaz debe mostrar: **cargando**, **error** (con opción de reintentar), **vacío** (no hay datos, con una acción para empezar) y **con datos**. Olvidar alguno deja pantallas en blanco.

Librerías como TanStack Query guardan en caché las respuestas, reintentan y evitan peticiones duplicadas. Para empezar, un hook propio con esos cuatro estados basta.
@sirve
Para construir aplicaciones con varias pantallas y datos del servidor que se sientan rápidas y no fallen en silencio.
@porque
Recargar la página entera en cada clic es lento. Pero al evitarlo, la aplicación debe encargarse de lo que antes hacía el navegador: historial, URL y estados de carga.
@como
El router escucha los cambios de la URL (History API), busca la ruta que coincide y renderiza su componente. Los botones atrás y adelante siguen funcionando porque cada navegación se guarda en el historial.
@diario
Un edificio con directorio: la URL es el número de oficina; el router es el directorio que te lleva; el cartel «volvemos en 5 minutos» es el estado de carga.
@codigo jsx
import { Link, Route, Routes, useParams } from "react-router";
function Detalle() {
  const { id } = useParams(); ## Lee el :id de la URL.
  const { datos, error, cargando } = useDatos(`/api/productos/${id}`); ## Hook propio con los estados.
  if (cargando) return <p>Cargando…</p>; ## Estado de carga.
  if (error) return <p role="alert">No se pudo cargar. <button onClick={() => location.reload()}>Reintentar</button></p>;
  return <h1>{datos.nombre}</h1>; ## Estado con datos.
}
export const App = () => <Routes><Route path="/producto/:id" element={<Detalle />} /></Routes>; ## Ruta con parámetro.
@guiado
Vas a crear dos páginas enlazadas.
- Instala react-router y envuelve la aplicación en BrowserRouter.
- Crea las rutas / y /acerca.
- Agrega un menú con Link a cada una.
- Prueba los botones atrás y adelante del navegador.
@solo
Agrega una ruta /usuario/:id que muestre el id y una ruta * con una página 404 que enlace al inicio.
@proyecto
Un catálogo con lista, detalle y búsqueda, que muestre los cuatro estados de cada petición.
@errores
- Usar <a href> para navegar dentro de la app :: Recarga la página; usa Link.
- Mostrar una pantalla en blanco mientras carga :: Muestra un indicador de carga.
- Tratar una lista vacía como un error :: Muestra un estado vacío con una acción.
@terminos
- single page application :: aplicación de una sola página :: Aplicación que cambia de vista sin recargar.
- route parameter :: parámetro de ruta :: Parte variable de la URL.
- loading state :: estado de carga :: Interfaz mientras llega la respuesta.
- empty state :: estado vacío :: Interfaz cuando no hay datos.
@resumen
- Una ruta, un componente.
- Navega con Link y lee parámetros con useParams.
- Toda petición: carga, error, vacío y datos.
@recursos
- React Router: documentación :: https://reactrouter.com
@quiz
? ¿Con qué se lee el id de /producto/:id?
* useParams
- useState
- useEffect
~ Devuelve los parámetros de la ruta actual.
? ¿Por qué usar Link en lugar de <a>?
* Para navegar sin recargar la página
- Porque <a> no existe en React
- Para que los enlaces sean azules
~ Mantiene el estado de la aplicación.
? La API devuelve una lista vacía. ¿Qué muestras?
* Un estado vacío con una acción para empezar
- Un mensaje de error
- Nada
~ No es un fallo: simplemente no hay datos todavía.

# Estado global, estilos y pruebas de componentes | 50 | react-store-con-suscripcion
@objetivos
- Decidir dónde vive cada estado: local, URL, servidor o global
- Usar un store pequeño con Zustand
- Probar un componente como lo usaría una persona
@explica
No todo estado es global. Antes de crear un store pregúntate dónde debe vivir el dato:
- **Local**: solo lo usa un componente (un menú abierto).
- **URL**: debe sobrevivir al recargar o compartirse (filtros, página actual).
- **Servidor**: viene de una API; vive en la caché de peticiones.
- **Global**: lo usan muchas partes y no viene del servidor (sesión, tema).

Para el estado global, **Zustand** ofrece un store con muy poco código; **Redux Toolkit** es más estructurado para equipos grandes. Ambos se basan en lo mismo: un estado central, acciones que lo cambian y componentes suscritos.

Para estilos, **Tailwind CSS** aplica clases utilitarias directamente en el JSX; librerías como **shadcn/ui** o Material UI dan componentes ya accesibles. **Framer Motion** añade animaciones declarativas.

**React Testing Library** prueba componentes como los usa una persona: busca elementos por su rol y su texto, hace clic y comprueba lo que aparece, sin mirar detalles internos.
@sirve
Para que la aplicación siga siendo comprensible cuando crece y para detectar errores antes que tus usuarios.
@porque
Poner todo en un store global hace que cualquier cambio afecte a todo. Probar detalles internos rompe las pruebas en cada refactorización aunque nada haya fallado de verdad.
@como
Un store guarda el estado y una lista de suscriptores. Cada cambio crea un estado nuevo y avisa a los suscriptores; cada componente solo se vuelve a renderizar si cambió la parte que selecciona.
@diario
En casa, tu cepillo de dientes es tuyo (local), la dirección está en el buzón para que la vea cualquiera (URL) y el calendario familiar en la nevera lo consultan todos (global).
@codigo jsx
import { create } from "zustand";
export const useTema = create((set) => ({ ## Crea el store y un hook para usarlo.
  oscuro: false,
  alternar: () => set((s) => ({ oscuro: !s.oscuro })), ## Acción que crea el estado nuevo.
}));
function BotonTema() {
  const { oscuro, alternar } = useTema(); ## Se suscribe al store.
  return <button onClick={alternar}>{oscuro ? "Tema claro" : "Tema oscuro"}</button>;
}
@guiado
Vas a probar un contador.
- Instala Vitest y React Testing Library.
- Renderiza el contador en la prueba.
- Busca el botón por su rol y su texto y haz clic.
- Comprueba que el texto muestra el valor nuevo.
@solo
Clasifica diez datos de una tienda (carrito, filtro de precio, producto actual, usuario, menú abierto…) según dónde deben vivir.
@proyecto
Una tienda con carrito en Zustand, filtros en la URL, estilos con Tailwind y tres pruebas de componentes.
@errores
- Poner todo en el store global :: Empieza local y sube solo cuando lo necesites.
- Probar el estado interno de un componente :: Prueba lo que la persona ve y hace.
- Buscar elementos por clase CSS en las pruebas :: Búscalos por rol y texto accesible.
@terminos
- global state :: estado global :: Datos compartidos por muchas partes de la aplicación.
- store :: almacén :: Objeto central que guarda el estado global.
- utility class :: clase utilitaria :: Clase CSS que aplica una sola regla.
- query by role :: consulta por rol :: Buscar un elemento por su función accesible.
@resumen
- Cada estado en su lugar: local, URL, servidor o global.
- Un store pequeño para lo global.
- Pruebas que imitan a una persona real.
@recursos
- Zustand :: https://zustand.docs.pmnd.rs
- Testing Library: consultas por prioridad :: https://testing-library.com/docs/queries/about
@quiz
? ¿Dónde debe vivir el filtro de búsqueda que se quiere compartir por enlace?
* En la URL
- En un estado local
- En una variable global
~ Así sobrevive al recargar y se puede compartir.
? En React Testing Library, ¿cómo conviene buscar un botón?
* Por su rol y su nombre accesible
- Por su clase CSS
- Por su posición en el DOM
~ Imita cómo lo encuentra una persona.
? ¿Qué hace un componente suscrito a un store cuando cambia otra parte del estado?
* No se vuelve a renderizar si su selección no cambió
- Se vuelve a renderizar siempre
- Se desmonta
~ Seleccionar solo lo necesario evita renders inútiles.

@examen
? ¿Qué tres estados debe mostrar una pantalla que pide datos?
* Cargando, error y éxito
- Solo éxito
- Abierta y cerrada
~ Cada estado necesita su interfaz.
? ¿Qué hace un parámetro de ruta como /cursos/:slug?
* Captura una parte variable de la URL
- Crea una carpeta
- Recarga la página
~ Se lee con useParams.
? ¿Qué prueba una prueba de componente bien escrita?
* Lo que la persona ve y hace
- Los nombres de las variables internas
- El orden de los imports
~ Se busca por rol y texto, no por detalles internos.

=== servidores-con-node-js
# Middleware, validación y manejo de errores | 50 | back-cadena-de-middleware
@objetivos
- Encadenar middleware en Express
- Validar el cuerpo de una petición antes de usarlo
- Centralizar el manejo de errores con respuestas claras
@explica
Una petición en Express atraviesa una **cadena de middleware**. Cada uno recibe `req`, `res` y `next`: puede responder (y cortar la cadena) o llamar a `next()` para pasar al siguiente. El orden importa: el que lee JSON debe ir antes de las rutas que lo usan.

Todo lo que llega del cliente es **no confiable**. Antes de usar `req.body`, `req.query` o `req.params`, valídalos con un esquema. Si no son válidos, responde **400** con un mensaje que diga qué corregir.

Los errores se manejan en un único **middleware de errores**, con cuatro parámetros `(err, req, res, next)`. Ahí decides el código: 400 datos inválidos, 401 sin sesión, 403 sin permiso, 404 no existe, 409 conflicto, 500 fallo inesperado. Al cliente nunca le envías la traza interna; la registras en el servidor.

Desde Express 5, si una ruta `async` lanza un error, llega sola al middleware de errores.
@sirve
Para que el servidor no se caiga con datos raros y que el frontend reciba respuestas que puede mostrar.
@porque
Repetir validaciones y try/catch en cada ruta produce olvidos. Un único punto de entrada y salida hace el comportamiento predecible.
@como
Express guarda los middleware en una lista en el orden en que los registras. Para cada petición recorre la lista y salta a los manejadores de error en cuanto alguien llama a `next(err)` o lanza una excepción.
@diario
El control de un aeropuerto: documentación, equipaje, seguridad y puerta, en ese orden. Si algo falla, te envían a un único mostrador de incidencias, que te explica el problema sin enseñarte el manual interno.
@codigo js
import express from "express";
import { z } from "zod";
const app = express();
app.use(express.json({ limit: "100kb" })); ## Lee JSON con un límite de tamaño.
const Tarea = z.object({ texto: z.string().trim().min(1).max(200) }); ## Esquema de lo que aceptamos.
app.post("/tareas", (req, res) => {
  const datos = Tarea.parse(req.body); ## Lanza un error si no es válido.
  res.status(201).json({ id: crypto.randomUUID(), ...datos }); ## 201: recurso creado.
});
app.use((err, req, res, next) => { ## Middleware de errores: cuatro parámetros.
  if (err instanceof z.ZodError) return res.status(400).json({ error: err.issues[0].message });
  console.error(err); ## Se registra en el servidor.
  res.status(500).json({ error: "Error interno" }); ## Mensaje genérico para el cliente.
});
@guiado
Vas a medir cuánto tarda cada petición.
- Escribe un middleware que guarde Date.now() al entrar.
- Usa res.on("finish") para calcular la duración.
- Muestra en consola método, ruta, código y milisegundos.
- Regístralo antes de las rutas y prueba varias peticiones.
@solo
Agrega validación a PATCH /tareas/:id que acepte solo el campo hecho como booleano y responda 404 si la tarea no existe.
@proyecto
Una API de notas con middleware de registro, validación con Zod en todas las rutas y un manejador central de errores.
@errores
- Registrar el middleware de JSON después de las rutas :: Las rutas reciben req.body vacío.
- Enviar err.stack al cliente :: Revela detalles internos; regístralo y responde un mensaje genérico.
- Confiar en req.body sin validar :: Valida con un esquema antes de usarlo.
@terminos
- middleware chain :: cadena de middleware :: Funciones que procesan la petición en orden.
- error handler :: manejador de errores :: Middleware que convierte errores en respuestas.
- validation :: validación :: Comprobar que los datos cumplen las reglas.
- payload :: carga útil :: Datos enviados en el cuerpo de la petición.
@resumen
- El orden de los middleware importa.
- Valida todo lo que entra.
- Un solo manejador de errores; trazas solo en el servidor.
@recursos
- Express: Manejo de errores :: https://expressjs.com/es/guide/error-handling.html
@quiz
? ¿Cuántos parámetros tiene un middleware de errores en Express?
* Cuatro
- Dos
- Tres
~ (err, req, res, next): así Express lo distingue.
? Llegan datos con un formato incorrecto. ¿Qué código respondes?
* 400
- 500
- 200
~ El error es del cliente y debe saber qué corregir.
? ¿Qué debe recibir el cliente cuando falla algo inesperado?
* Un mensaje genérico, sin detalles internos
- La traza completa del error
- Nada, la conexión se cierra
~ La traza se registra en el servidor.

# Node.js por dentro: event loop, archivos y entorno | 45
@objetivos
- Explicar por qué Node atiende muchas peticiones con un solo hilo
- Leer archivos y variables de entorno de forma segura
- Evitar bloquear el servidor
@explica
Node.js ejecuta tu JavaScript en **un solo hilo**, pero delega las operaciones lentas (red, disco, base de datos) al sistema. Mientras espera, el **event loop** atiende otras peticiones. Cuando la operación termina, su callback o promesa vuelve a la cola.

Por eso Node es excelente para servidores que esperan mucho (APIs, chats) y malo para cálculos pesados en el hilo principal: un bucle de varios segundos **bloquea a todos** los usuarios. Para eso existen los *worker threads*.

Las **variables de entorno** (`process.env`) guardan configuración que cambia entre máquinas: puerto, URL de la base de datos, claves. Nunca se escriben en el código ni se suben al repositorio; se cargan desde un archivo `.env` ignorado por Git o desde el panel del servidor.

Los módulos `node:fs/promises` y `node:path` leen archivos sin bloquear y construyen rutas que funcionan en Windows y Linux.
@sirve
Para escribir servidores que no se congelen y que se configuren sin tocar el código.
@porque
Los servidores tradicionales usaban un hilo por conexión y consumían mucha memoria. Node apostó por un hilo con operaciones no bloqueantes.
@como
El event loop recorre fases: temporizadores, operaciones de entrada y salida terminadas, `setImmediate` y cierres. Entre cada tarea ejecuta las microtareas (promesas resueltas).
@diario
Un mesero que toma un pedido, lo deja en la cocina y atiende otra mesa mientras se cocina. Si se pusiera a cocinar él mismo, todas las mesas esperarían.
@codigo js
import { readFile } from "node:fs/promises"; ## Versión con promesas: no bloquea.
import { join } from "node:path";
const PUERTO = Number(process.env.PORT ?? 3000); ## Configuración desde el entorno, con valor por defecto.
const ruta = join(import.meta.dirname, "datos", "productos.json"); ## Ruta correcta en cualquier sistema.
const productos = JSON.parse(await readFile(ruta, "utf8")); ## Espera sin bloquear el hilo.
console.log(`Escuchando en ${PUERTO} con ${productos.length} productos`);
@guiado
Vas a comprobar qué es bloquear.
- Crea una ruta /rapida que responda al instante.
- Crea una ruta /lenta con un bucle de 3 segundos.
- Abre /lenta y enseguida /rapida en otra pestaña.
- Observa que /rapida espera: el hilo estaba ocupado.
@solo
Mueve el puerto y un mensaje de bienvenida a variables de entorno, con un .env y un .env.example sin valores secretos.
@proyecto
Una API que lea su catálogo de un archivo JSON al arrancar y se configure por completo con variables de entorno.
@errores
- Usar readFileSync dentro de una ruta :: Bloquea a todos; usa la versión con promesas.
- Subir el .env al repositorio :: Añádelo a .gitignore y comparte un .env.example.
- Concatenar rutas con "/" :: Usa path.join.
@terminos
- event loop :: bucle de eventos :: Mecanismo que reparte el trabajo del único hilo.
- non-blocking I/O :: entrada y salida no bloqueante :: Operaciones lentas que no detienen el hilo.
- environment variable :: variable de entorno :: Configuración externa al código.
- worker thread :: hilo trabajador :: Hilo aparte para cálculos pesados.
@resumen
- Un hilo, muchas esperas en paralelo.
- No bloquees el hilo con cálculos largos.
- La configuración vive en el entorno, no en el código.
@recursos
- Node.js: El event loop :: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
@quiz
? ¿Qué ocurre si una ruta ejecuta un bucle de 5 segundos?
* Las demás peticiones esperan
- Solo esa petición espera
- Node crea otro hilo automáticamente
~ El JavaScript se ejecuta en un solo hilo.
? ¿Dónde debe estar la URL de la base de datos?
* En una variable de entorno
- Escrita en el código
- En el README
~ Cambia entre máquinas y puede contener contraseñas.
? ¿Por qué usar path.join?
* Construye rutas válidas en cualquier sistema operativo
- Es más rápido que un string
- Lo exige Express
~ Windows y Linux usan separadores distintos.

@examen
? ¿Qué hace next() en un middleware de Express?
* Pasa la petición al siguiente middleware
- Termina la respuesta
- Reinicia el servidor
~ Así se encadenan.
? ¿Cómo reconoce Express un middleware de errores?
* Porque recibe cuatro parámetros
- Por su nombre
- Porque va primero
~ (err, req, res, next).
? ¿Qué pasa si bloqueas el event loop con un cálculo largo?
* El servidor deja de atender otras peticiones
- Nada
- Se ejecuta en otro núcleo automáticamente
~ Node atiende todo en un solo hilo.

=== autenticacion
# Contraseñas, sesiones y cookies seguras | 50 | back-leer-cookies
@objetivos
- Guardar contraseñas con un hash lento y sal
- Crear sesiones con cookies HttpOnly, Secure y SameSite
- Cerrar sesión de verdad
@explica
**Autenticación** responde «¿quién eres?». **Autorización** responde «¿qué puedes hacer?».

Las contraseñas **nunca** se guardan tal cual ni cifradas: se guarda un **hash** con una función lenta (bcrypt, scrypt o Argon2) y una **sal** aleatoria por usuario. Así, aunque roben la base de datos, recuperar las contraseñas cuesta muchísimo.

Tras el inicio de sesión, el servidor crea una **sesión**: genera un identificador aleatorio largo, lo guarda en la base de datos con el usuario y una caducidad, y lo envía en una **cookie**. Esa cookie debe ser:
- **HttpOnly**: JavaScript no puede leerla, así un ataque XSS no la roba.
- **Secure**: solo viaja por HTTPS.
- **SameSite=Lax**: no se envía en la mayoría de peticiones desde otros sitios (protege de CSRF).

Cerrar sesión significa **borrar la sesión en el servidor**, no solo la cookie.
@sirve
Para que solo cada persona acceda a su cuenta y una filtración no exponga sus contraseñas.
@porque
Muchas personas reutilizan contraseñas. Si un sitio las guarda mal, el atacante entra también a su correo y su banco.
@como
En cada petición el servidor lee la cookie, busca la sesión, comprueba que no ha caducado y carga al usuario. Las funciones de hash lentas tardan decenas de milisegundos a propósito: imperceptible para una persona, enorme para quien prueba millones de contraseñas.
@diario
La pulsera de un hotel: te la ponen al mostrar tu documento (inicio de sesión), te identifica en el resto del hotel (cookie) y al irte la desactivan en recepción (cierre en el servidor), no basta con quitártela.
@codigo js
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const hashLento = promisify(scrypt);
export async function guardarClave(clave) {
  const sal = randomBytes(16); ## Sal aleatoria por usuario.
  const hash = await hashLento(clave, sal, 64); ## Hash lento a propósito.
  return `${sal.toString("hex")}:${hash.toString("hex")}`;
}
export async function comprobar(clave, guardada) {
  const [sal, hash] = guardada.split(":").map((x) => Buffer.from(x, "hex"));
  return timingSafeEqual(hash, await hashLento(clave, sal, 64)); ## Compara sin filtrar información por el tiempo.
}
@guiado
Vas a revisar las cookies de un sitio real.
- Inicia sesión en un sitio que uses.
- Abre las herramientas de desarrollo, pestaña Application, sección Cookies.
- Busca la cookie de sesión y mira las columnas HttpOnly, Secure y SameSite.
- Explica qué ataque evita cada una.
@solo
Escribe el flujo de inicio de sesión: buscar usuario, comparar la contraseña, crear la sesión y enviar la cookie. Responde el mismo mensaje si el correo no existe o la clave es incorrecta.
@proyecto
Un sistema de cuentas con registro, inicio y cierre de sesión, sesiones con caducidad y límite de intentos.
@errores
- Guardar contraseñas en texto plano o con MD5 :: Usa scrypt, bcrypt o Argon2 con sal.
- Decir «el correo no existe» :: Revela qué cuentas existen; usa un mensaje único.
- Cerrar sesión solo borrando la cookie :: Borra también la sesión en el servidor.
@terminos
- authentication :: autenticación :: Comprobar la identidad.
- authorization :: autorización :: Comprobar los permisos.
- salt :: sal :: Valor aleatorio que hace único cada hash.
- HttpOnly :: solo HTTP :: Cookie que JavaScript no puede leer.
@resumen
- Contraseñas: hash lento con sal, nunca texto plano.
- Cookie de sesión HttpOnly, Secure y SameSite.
- Cerrar sesión borra la sesión en el servidor.
@recursos
- OWASP: Almacenamiento de contraseñas :: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- MDN: Cookies HTTP :: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Cookies
@quiz
? ¿Cómo se deben guardar las contraseñas?
* Con un hash lento y una sal por usuario
- Cifradas con una clave del servidor
- En texto plano en una tabla protegida
~ Así no se pueden recuperar aunque roben la base.
? ¿Qué evita el atributo HttpOnly?
* Que JavaScript lea la cookie
- Que la cookie viaje por HTTP
- Que la cookie caduque
~ Un script inyectado no puede robar la sesión.
? El correo no existe. ¿Qué responde el inicio de sesión?
* El mismo mensaje que con una contraseña incorrecta
- «Ese correo no está registrado»
- Un error 500
~ No revela qué cuentas existen.

# JWT, roles y control de acceso | 50 | back-permisos-por-rol,back-sesion-vigente
@objetivos
- Explicar qué es un JWT y cuándo conviene
- Proteger rutas por rol con middleware
- Comprobar que cada recurso pertenece a quien lo pide
@explica
Un **JWT** (*JSON Web Token*) es un texto firmado con tres partes: cabecera, datos (*payload*) y firma. El servidor lo firma con un secreto; al recibirlo, comprueba la firma y la caducidad sin consultar la base de datos.

Ventaja: escala sin compartir sesiones entre servidores. Desventaja: **no se puede revocar** antes de que caduque, salvo que mantengas una lista. Por eso se usan con caducidad corta. Los datos del JWT **no están cifrados**, solo firmados: cualquiera puede leerlos, así que nunca pongas secretos en ellos.

El **control de acceso** se hace en el servidor en dos niveles:
- **Por rol**: solo ADMIN entra a `/admin`.
- **Por propiedad**: un usuario solo puede ver o modificar **sus** pedidos. Olvidarlo es la vulnerabilidad más común de las API (*Broken Object Level Authorization*).

401 significa «no sé quién eres»; 403, «sé quién eres y no puedes».
@sirve
Para que cada persona vea y cambie solo lo que le corresponde.
@porque
Ocultar un botón en el frontend no protege nada: cualquiera puede llamar a la API directamente.
@como
Al verificar un JWT, el servidor vuelve a calcular la firma con su secreto sobre la cabecera y los datos; si no coincide, alguien lo modificó. Después comprueba `exp`, la fecha de caducidad.
@diario
Una entrada de concierto con holograma (firma): el portero comprueba que es auténtica sin llamar a la taquilla. La zona VIP (rol) tiene otro control, y tu asiento numerado (propiedad) es solo tuyo.
@codigo js
export const requiereRol = (rol) => (req, res, next) => { ## Fábrica de middleware.
  if (!req.usuario) return res.status(401).json({ error: "Inicia sesión" }); ## No autenticado.
  if (req.usuario.rol !== rol) return res.status(403).json({ error: "Sin permiso" }); ## Autenticado sin permiso.
  next();
};
app.get("/pedidos/:id", async (req, res) => {
  const pedido = await db.pedido.findFirst({ where: { id: req.params.id, usuarioId: req.usuario.id } }); ## Filtra por dueño.
  if (!pedido) return res.status(404).json({ error: "No existe" }); ## 404: no revela pedidos ajenos.
  res.json(pedido);
});
@guiado
Vas a leer un JWT.
- Copia un JWT de ejemplo de la documentación oficial.
- Sepáralo por los puntos en tres partes.
- Decodifica la segunda parte desde Base64URL.
- Observa que los datos se leen sin conocer el secreto.
@solo
Escribe un middleware que permita editar un comentario solo a su autor o a un administrador.
@proyecto
Una API de tareas multiusuario donde cada persona solo ve las suyas y el administrador ve estadísticas generales.
@errores
- Guardar datos sensibles en el JWT :: Solo están firmados, no cifrados.
- Filtrar por dueño solo en el frontend :: Filtra siempre en la consulta del servidor.
- JWT sin caducidad :: Usa caducidades cortas.
@terminos
- JSON Web Token :: token web JSON :: Credencial firmada que el servidor verifica.
- claim :: afirmación :: Dato dentro del token, como el id o la caducidad.
- role-based access control :: control de acceso por roles :: Permisos según el rol.
- broken object level authorization :: autorización rota a nivel de objeto :: Acceder a recursos ajenos cambiando el id.
@resumen
- JWT: firmado, no cifrado y difícil de revocar.
- Autoriza por rol y por propiedad en el servidor.
- 401 sin sesión, 403 sin permiso.
@recursos
- JWT: introducción :: https://jwt.io/introduction
- OWASP API Security Top 10 :: https://owasp.org/API-Security/
@quiz
? ¿Se pueden leer los datos de un JWT sin el secreto?
* Sí, solo están firmados
- No, están cifrados
- Solo el administrador
~ La firma impide modificarlos, no leerlos.
? Un usuario pide /pedidos/42, que es de otra persona. ¿Qué debe pasar?
* El servidor no lo devuelve porque filtra por dueño
- Se muestra porque inició sesión
- El frontend oculta el botón
~ La comprobación de propiedad se hace en el servidor.
? Una persona con sesión intenta entrar a /admin sin ser administradora. ¿Código?
* 403
- 401
- 404
~ Sabemos quién es, pero no tiene permiso.

@examen
? ¿Cómo se guarda una contraseña?
* Con un hash lento como bcrypt o argon2
- Cifrada con una clave
- En texto plano
~ Un hash no se puede revertir.
? ¿Qué atributo impide que JavaScript lea una cookie?
* HttpOnly
- Secure
- Path
~ Protege la sesión frente a XSS.
? ¿Qué contiene la firma de un JWT?
* Una prueba de que el contenido no se modificó
- La contraseña cifrada
- El contenido oculto
~ El contenido es legible; la firma evita cambios.

=== arquitectura
# Capas, responsabilidades y pruebas | 45 | back-inyeccion-de-dependencias
@objetivos
- Separar rutas, servicios y acceso a datos
- Aplicar el principio de responsabilidad única
- Inyectar dependencias para poder probar
@explica
Cuando todo está en el manejador de la ruta (leer la petición, validar, calcular, consultar la base y responder), el código se vuelve imposible de probar y de cambiar. Una arquitectura en **capas** separa responsabilidades:
- **Controlador o ruta**: traduce HTTP. Lee la petición y elige el código de respuesta.
- **Servicio**: las reglas del negocio. No sabe nada de HTTP.
- **Repositorio**: habla con la base de datos.

Cada capa solo llama a la de abajo. Así puedes cambiar Express por otro framework, o PostgreSQL por otra base, tocando una sola capa.

La **inyección de dependencias** consiste en que un servicio reciba lo que necesita (el repositorio, el reloj, el correo) en lugar de crearlo. En una prueba le pasas una versión falsa y pruebas la regla sin base de datos.

Es lo que hacen frameworks como **NestJS**, con módulos, controladores y proveedores. MVC (modelo, vista, controlador) es la misma idea aplicada a aplicaciones que generan HTML.
@sirve
Para que un proyecto pueda crecer, probarse y entenderse por personas nuevas.
@porque
El código mezclado obliga a entender todo para cambiar una línea. Las capas limitan cuánto hay que leer.
@como
Las dependencias se crean una vez al arrancar (en `main` o en el contenedor del framework) y se pasan a quien las necesita. El código de negocio depende de interfaces, no de implementaciones concretas.
@diario
Un restaurante: el mesero (controlador) toma el pedido, el cocinero (servicio) decide cómo prepararlo y el encargado de la despensa (repositorio) trae los ingredientes. El cocinero no atiende mesas.
@codigo js
export function crearServicioPedidos({ repo, reloj }) { ## Recibe sus dependencias.
  return {
    async crear(usuarioId, items) {
      if (!items.length) throw new Error("El pedido está vacío"); ## Regla de negocio.
      const total = items.reduce((s, i) => s + i.precio * i.cantidad, 0);
      return repo.guardar({ usuarioId, items, total, fecha: reloj() }); ## Delega en el repositorio.
    },
  };
}
const falso = { guardar: async (p) => p }; ## En una prueba: repositorio falso.
const servicio = crearServicioPedidos({ repo: falso, reloj: () => new Date("2026-01-01") });
@guiado
Vas a separar una ruta en capas.
- Toma una ruta que valide, calcule y guarde en un mismo bloque.
- Mueve el cálculo a una función de servicio.
- Mueve la consulta a una función de repositorio.
- Deja en la ruta solo la lectura de la petición y la respuesta.
@solo
Escribe una prueba del servicio de pedidos que use un repositorio falso y compruebe el total.
@proyecto
Reorganiza tu API de notas en carpetas rutas, servicios y repositorios, con pruebas de los servicios.
@errores
- Servicios que reciben req y res :: El servicio no debe saber de HTTP.
- Crear la conexión a la base dentro de cada función :: Créala una vez e inyéctala.
- Capas por obligación en un script de 50 líneas :: La arquitectura se adapta al tamaño del problema.
@terminos
- layered architecture :: arquitectura en capas :: Organización por responsabilidades.
- single responsibility :: responsabilidad única :: Un módulo, un motivo para cambiar.
- dependency injection :: inyección de dependencias :: Recibir lo que se necesita en lugar de crearlo.
- repository :: repositorio :: Capa de acceso a datos.
@resumen
- Ruta traduce HTTP, servicio decide y repositorio guarda.
- Inyecta dependencias para poder probar.
- Usa la estructura que el tamaño del proyecto justifica.
@recursos
- NestJS: primeros pasos :: https://docs.nestjs.com/first-steps
@quiz
? ¿Dónde va la regla «un pedido no puede estar vacío»?
* En el servicio
- En la ruta
- En el repositorio
~ Es una regla del negocio, independiente de HTTP.
? ¿Para qué sirve inyectar el repositorio?
* Para poder usar uno falso en las pruebas
- Para que el código sea más rápido
- Para no usar base de datos
~ Permite probar la lógica sin dependencias reales.
? ¿Qué no debería saber un servicio?
* Qué código HTTP se responde
- Las reglas del negocio
- Qué datos necesita
~ Eso es tarea del controlador.

# SOLID, patrones y registros | 45 | back-estrategia-de-descuento
@objetivos
- Reconocer los cinco principios SOLID con ejemplos
- Usar el patrón estrategia para evitar cadenas de if
- Escribir registros útiles para diagnosticar problemas
@explica
**SOLID** reúne cinco principios para código fácil de cambiar:
- **S**, responsabilidad única: cada módulo tiene un motivo para cambiar.
- **O**, abierto/cerrado: añades comportamiento nuevo sin modificar el que ya funciona.
- **L**, sustitución de Liskov: una implementación puede reemplazar a otra sin sorpresas.
- **I**, segregación de interfaces: interfaces pequeñas en vez de una gigante.
- **D**, inversión de dependencias: dependes de abstracciones, no de detalles concretos.

El patrón **estrategia** aplica O y D: en lugar de un `if` por cada tipo de descuento, guardas una función por tipo en un objeto y eliges la adecuada. Un tipo nuevo es una entrada nueva, sin tocar las anteriores.

Los **registros** (*logs*) cuentan qué pasó en producción. Deben ser **estructurados** (JSON con campos), tener **nivel** (info, warn, error) y un **identificador de petición** para seguir una operación. Nunca registres contraseñas, tokens ni datos personales completos.
@sirve
Para añadir funciones sin romper las existentes y para entender un fallo a las tres de la mañana.
@porque
Los cambios en código rígido rompen cosas lejanas. Y sin registros, un error en producción es una adivinanza.
@como
Una librería como pino escribe cada registro como una línea JSON. Un sistema de monitoreo las recoge y permite buscar por campo: todas las peticiones lentas de un usuario, o todos los errores de una ruta.
@diario
Un enchufe estándar (abstracción): cualquier electrodoméstico (implementación) funciona sin rehacer la instalación. Y la bitácora de un barco (registros) permite reconstruir qué pasó en el viaje.
@codigo js
const descuentos = { ## Una estrategia por tipo.
  ninguno: (t) => t,
  porcentaje: (t, v) => t * (1 - v / 100),
  fijo: (t, v) => Math.max(0, t - v),
};
export function aplicar(total, { tipo, valor }) {
  const estrategia = descuentos[tipo]; ## Elige sin cadenas de if.
  if (!estrategia) throw new Error(`Descuento desconocido: ${tipo}`);
  return estrategia(total, valor);
}
logger.info({ peticion: req.id, ruta: req.path, ms: 42 }, "pedido creado"); ## Registro estructurado.
@guiado
Vas a refactorizar una cadena de if.
- Escribe una función de envío con if para estándar, urgente y recogida.
- Crea un objeto con una función por tipo.
- Sustituye los if por la búsqueda en el objeto.
- Añade el tipo internacional sin modificar los anteriores.
@solo
Identifica qué principio SOLID incumple una clase Usuario que guarda en la base, envía correos y genera PDF, y propón cómo dividirla.
@proyecto
Agrega registros estructurados con identificador de petición a tu API y muestra una búsqueda de las peticiones más lentas.
@errores
- Aplicar patrones por moda :: Úsalos cuando resuelvan un problema real.
- console.log de objetos enteros con contraseñas :: Registra solo los campos necesarios.
- Registros sin contexto como «error» :: Incluye qué, dónde y para quién.
@terminos
- SOLID :: SOLID :: Cinco principios de diseño orientado a objetos.
- strategy pattern :: patrón estrategia :: Elegir un algoritmo entre varios intercambiables.
- structured logging :: registro estructurado :: Registros como datos con campos.
- log level :: nivel de registro :: Gravedad del mensaje.
@resumen
- SOLID ayuda a cambiar sin romper.
- Estrategia: datos en lugar de cadenas de if.
- Registros estructurados, con contexto y sin secretos.
@recursos
- Refactoring Guru: Strategy :: https://refactoring.guru/es/design-patterns/strategy
@quiz
? Añadir un tipo de descuento sin modificar los existentes aplica…
* El principio abierto/cerrado
- La responsabilidad única
- La segregación de interfaces
~ Abierto a extensión, cerrado a modificación.
? ¿Qué no debe aparecer nunca en un registro?
* Contraseñas y tokens
- El código de estado
- La duración de la petición
~ Los registros los leen muchas personas y sistemas.
? ¿Para qué sirve el identificador de petición en los registros?
* Para seguir todos los registros de una misma operación
- Para cifrar los registros
- Para ordenarlos alfabéticamente
~ Une los pasos de una petición en distintos servicios.

@examen
? ¿Qué hace la capa de servicios?
* Contiene las reglas de negocio
- Define las rutas HTTP
- Dibuja la interfaz
~ Las rutas solo traducen HTTP.
? ¿Qué facilita la inyección de dependencias?
* Sustituir piezas en las pruebas
- Escribir menos tipos
- Evitar la base de datos
~ Puedes pasar una base falsa.
? ¿Qué dice el principio de responsabilidad única?
* Cada módulo debe tener un solo motivo para cambiar
- Cada archivo una sola línea
- Una clase por proyecto
~ Es la S de SOLID.
