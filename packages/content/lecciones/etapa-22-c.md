=== fundamentos-de-c
# Tu primer programa en C | 50 | c-tamano-de-los-tipos,c-suma-de-8-bits-sin-signo
@objetivos
- Compilar y ejecutar un programa en C con gcc
- Usar tipos con tamaño conocido y entender los desbordamientos
- Escribir funciones, condicionales y ciclos en C
@explica
**C** fue creado por Dennis Ritchie en 1972 para escribir el sistema operativo Unix. Hoy está en los núcleos de Linux y Windows, en Python (CPython), en bases de datos como PostgreSQL y SQLite, en microcontroladores y en el software de vuelo de muchas naves. Aprender C es aprender cómo funciona la máquina.

Diferencias con JavaScript y Python:

- **Se compila**: `gcc -Wall -Wextra -o hola hola.c` traduce el código a un ejecutable. El compilador detecta muchos errores antes de ejecutar.
- **Tipado estático y con tamaño**: `char` (1 byte), `int` (normalmente 4), `double` (8). El tamaño de `int` depende de la plataforma; el código portable usa `<stdint.h>`: `int32_t`, `uint8_t`, `uint64_t`.
- **Sin recolector de basura**: tú reservas y liberas la memoria.
- **El programa empieza en `main`**, que devuelve 0 si todo fue bien.
- `printf` muestra texto con formato: `%d` enteros, `%f` decimales, `%s` cadenas, `%x` hexadecimal.

El **desbordamiento** es peligroso: un `uint8_t` con 255 al que sumas 1 da 0 en silencio, y desbordar un entero **con signo** es **comportamiento indefinido**: el compilador puede hacer cualquier cosa. El código seguro comprueba antes de operar.
@sirve
Para programar sistemas embebidos, sistemas operativos, controladores, motores de juegos y software de alto rendimiento, y para entender lo que hacen por debajo los lenguajes de alto nivel.
@porque
C da control total sobre la memoria y el tiempo de ejecución: no hay pausas del recolector ni sorpresas. Por eso se usa donde cada microsegundo y cada byte cuentan.
@como
gcc hace cuatro pasos: el preprocesador expande #include y #define, el compilador traduce a ensamblador, el ensamblador genera código objeto y el enlazador une tu código con las bibliotecas en un ejecutable.
@diario
Cocinar desde cero en lugar de pedir comida: más trabajo y más riesgo de quemarte, pero controlas cada ingrediente y cada minuto.
@codigo c
#include <stdio.h> ## Incluye printf.
#include <stdint.h> ## Tipos de tamaño exacto.
int32_t cuadrado(int32_t x) { return x * x; } ## Función con tipos explícitos.
int main(void) { ## El programa empieza aquí.
    uint8_t contador = 255;
    contador = contador + 1; ## Da la vuelta: vale 0.
    printf("%d %d %zu\n", cuadrado(7), contador, sizeof(int32_t)); ## 49 0 4
    return 0; ## 0 significa «todo bien».
}
@guiado
En tu computadora (en Windows, instala gcc con MSYS2 o usa WSL):
- Guarda el ejemplo en hola.c.
- Compílalo con gcc -Wall -Wextra -o hola hola.c y ejecútalo.
- Quita el #include <stdio.h> y lee la advertencia del compilador.
- Imprime con sizeof el tamaño de char, int, long, double y de un puntero.
@solo
Escribe un programa que calcule el factorial de 1 a 20 con uint64_t y detecte en qué número se desbordaría un int32_t.
@proyecto
Escribe en C una calculadora de línea de comandos que lea operaciones como «12 + 7», valide la entrada y compruebe los desbordamientos antes de calcular.
@errores
- Ignorar las advertencias del compilador :: Compila con -Wall -Wextra y deja cero advertencias.
- Suponer que int tiene 4 bytes en todas partes :: Usa int32_t y familia.
- Sumar sin comprobar el desbordamiento :: Comprueba antes: si a > MAX - b, no sumes.
@terminos
- compiler :: compilador :: Traduce el código fuente a código máquina.
- linker :: enlazador :: Une el código objeto con las bibliotecas.
- undefined behavior :: comportamiento indefinido :: Caso sin resultado garantizado por el estándar.
- fixed-width integer :: entero de ancho fijo :: Tipo con un número exacto de bits.
@resumen
- C se compila y da control total sobre memoria y tiempo.
- Usa tipos de tamaño exacto y cero advertencias.
- El desbordamiento con signo es comportamiento indefinido.
@recursos
- Referencia de C en cppreference (en inglés) :: https://en.cppreference.com/w/c
- Modern C, de Jens Gustedt (en inglés, gratis) :: https://gustedt.gitlabpages.inria.fr/modern-c/
@quiz
? ¿Qué función ejecuta primero un programa en C?
* main
- start
- init
~ El punto de entrada es main.
? ¿Qué pasa al sumar 1 a un uint8_t que vale 255?
* Vale 0
- Vale 256
- El programa se detiene
~ Da la vuelta en silencio.
? ¿Por qué usar int32_t en vez de int?
* Porque su tamaño es el mismo en todas las plataformas
- Porque es más rápido siempre
- Porque int no existe
~ Garantiza 32 bits.

# Arreglos y cadenas en C | 50 | c-longitud-de-una-cadena-de-c,c-copia-segura
@objetivos
- Declarar y recorrer arreglos de tamaño fijo
- Entender las cadenas terminadas en nulo
- Evitar desbordamientos de búfer con funciones seguras
@explica
Un **arreglo** en C es un bloque contiguo de memoria de tamaño fijo: `int notas[5];`. **C no comprueba los límites**: `notas[10] = 3;` escribe en memoria ajena sin avisar. Es responsabilidad tuya recorrer solo hasta el tamaño.

Una **cadena** en C no es un tipo propio: es un arreglo de `char` que termina en el byte **0** (`'\0'`, el **terminador nulo**). `"Hola"` ocupa 5 bytes: 'H', 'o', 'l', 'a' y 0. Las funciones de `<string.h>` recorren hasta encontrar ese 0: `strlen` cuenta, `strcmp` compara, `strcpy` copia.

El peligro: si el terminador falta o el destino es pequeño, esas funciones siguen leyendo o escribiendo fuera del arreglo. Es el **desbordamiento de búfer** (*buffer overflow*), la vulnerabilidad más explotada de la historia: el gusano Morris de 1988 se propagó así. Las defensas:

- Usar funciones con tamaño: `snprintf(destino, sizeof destino, "%s", origen)` en lugar de `strcpy` o `sprintf`.
- No usar nunca `gets`, eliminada del estándar.
- Compilar con protecciones (`-fstack-protector-strong`, `-D_FORTIFY_SOURCE=2`) y probar con AddressSanitizer.
@sirve
Para manejar texto y datos de forma segura en C y entender por qué los lenguajes modernos comprueban los límites.
@porque
Una sola copia sin límite puede permitir que un atacante sobrescriba la memoria del programa y tome su control.
@como
Las variables locales viven en la pila junto a la dirección de retorno de la función. Desbordar un arreglo local puede sobrescribir esa dirección y hacer que la función «vuelva» a un código elegido por el atacante.
@diario
Llenar un vaso sin mirar: el agua no se detiene en el borde, se derrama sobre la mesa. C no mira el borde por ti.
@codigo c
#include <stdio.h>
#include <string.h>
int main(void) {
    char saludo[] = "Hola"; ## 5 bytes: H o l a \0
    char destino[4];
    printf("%zu %zu\n", strlen(saludo), sizeof saludo); ## 4 caracteres, 5 bytes.
    snprintf(destino, sizeof destino, "%s", saludo); ## Copia segura: trunca a "Hol".
    printf("%s\n", destino);
    return 0;
}
@guiado
En tu computadora con gcc:
- Compila el ejemplo y comprueba que destino contiene «Hol».
- Cambia snprintf por strcpy y compila con -fsanitize=address.
- Ejecuta y lee el informe de AddressSanitizer sobre el desbordamiento.
- Escribe tu propia función mi_strlen y compárala con strlen.
@solo
Escribe una función que invierta una cadena en el sitio, recorriendo solo hasta el terminador y sin usar string.h.
@proyecto
Crea un analizador de archivos CSV en C que lea línea a línea con fgets en un búfer fijo, separe campos sin desbordar y detecte líneas demasiado largas.
@errores
- Olvidar el espacio para el terminador :: Una cadena de n caracteres necesita n + 1 bytes.
- Usar strcpy, sprintf o gets :: Usa snprintf y fgets con el tamaño del destino.
- Recorrer un arreglo con <= tamaño :: El último índice válido es tamaño - 1.
@terminos
- null terminator :: terminador nulo :: Byte 0 que marca el final de una cadena.
- buffer overflow :: desbordamiento de búfer :: Escribir fuera de los límites de un arreglo.
- bounds checking :: comprobación de límites :: Verificar que un índice es válido.
- AddressSanitizer :: AddressSanitizer :: Herramienta que detecta accesos inválidos a memoria.
@resumen
- Arreglos de tamaño fijo y sin comprobación de límites.
- Las cadenas terminan en 0: cuenta siempre ese byte.
- snprintf y fgets, nunca gets; AddressSanitizer al probar.
@recursos
- Desbordamiento de búfer en Wikipedia :: https://es.wikipedia.org/wiki/Desbordamiento_de_b%C3%BAfer
- AddressSanitizer (en inglés) :: https://github.com/google/sanitizers/wiki/AddressSanitizer
@quiz
? ¿Cuántos bytes ocupa la cadena "Hola" en C?
* 5
- 4
- 8
~ Cuatro letras y el terminador.
? ¿Qué hace C si escribes fuera de un arreglo?
* Nada: escribe en memoria ajena sin avisar
- Lanza una excepción
- Amplía el arreglo
~ No comprueba los límites.
? ¿Qué función copia una cadena con límite de tamaño?
* snprintf
- strcpy
- gets
~ Recibe el tamaño del destino.

@examen
? ¿Qué herramienta compila C?
* gcc
- npm
- pip
~ También clang.
? ¿Qué marca el final de una cadena en C?
* El byte 0
- Un salto de línea
- Su longitud guardada al principio
~ El terminador nulo.
? ¿Qué es el comportamiento indefinido?
* Un caso en que el estándar no garantiza ningún resultado
- Un error de sintaxis
- Una advertencia del compilador
~ Puede pasar cualquier cosa.
? ¿Qué vulnerabilidad provoca copiar sin límite?
* Desbordamiento de búfer
- Inyección SQL
- XSS
~ Escribe fuera del arreglo.
? ¿Qué cabecera aporta int32_t y uint8_t?
* stdint.h
- stdio.h
- string.h
~ Tipos de ancho fijo.

=== punteros-y-memoria
# Punteros | 55 | punteros-aritmetica-de-punteros,punteros-seguir-punteros
@objetivos
- Entender qué es un puntero y cómo se usa
- Relacionar punteros, arreglos y aritmética de punteros
- Pasar datos por referencia a funciones
@explica
Toda variable vive en una **dirección** de memoria. Un **puntero** es una variable que guarda una dirección.

- `int x = 42;` crea un entero.
- `int *p = &x;` crea un puntero a entero con la dirección de x (`&` obtiene la dirección).
- `*p` **desreferencia**: accede al valor apuntado. `*p = 7;` cambia x.
- `NULL` es un puntero que no apunta a nada. Desreferenciarlo provoca un fallo (*segmentation fault*).

Los **arreglos y los punteros** están muy unidos: el nombre de un arreglo se convierte en un puntero a su primer elemento, y `a[i]` es exactamente `*(a + i)`. La **aritmética de punteros** avanza en elementos, no en bytes: si p apunta a un `int` de 4 bytes, `p + 1` está 4 bytes más allá.

En C los argumentos se pasan **por valor** (copia). Para que una función modifique una variable del llamante se le pasa un **puntero**: `void intercambiar(int *a, int *b)`. Es también la forma de devolver varios resultados.

Un puntero a puntero (`int **pp`) añade un nivel de indirección. Las reglas de la NASA limitan los punteros a un solo nivel de desreferencia porque cada nivel hace el código más difícil de analizar.
@sirve
Para estructuras de datos dinámicas (listas, árboles), para trabajar con hardware y para entender cómo funcionan las referencias en todos los lenguajes.
@porque
En JavaScript los objetos y arreglos se pasan por referencia sin que lo veas; en C lo haces explícito. Entenderlo explica por qué modificar un objeto dentro de una función lo cambia fuera.
@como
Una dirección es solo un número: la posición de un byte en el espacio de memoria del proceso. El sistema operativo traduce esas direcciones virtuales a físicas, y si accedes a una página que no te pertenece, envía la señal de segmentation fault.
@diario
La dirección de una casa escrita en un papel: el papel no es la casa, pero con él puedes ir y cambiar los muebles.
@codigo c
#include <stdio.h>
void intercambiar(int *a, int *b) { int t = *a; *a = *b; *b = t; } ## Recibe direcciones.
int main(void) {
    int x = 1, y = 2;
    intercambiar(&x, &y); ## Pasa las direcciones con &.
    int v[3] = {10, 20, 30};
    int *p = v; ## El arreglo se convierte en puntero al primero.
    printf("%d %d %d %d\n", x, y, *(p + 2), p[1]); ## 2 1 30 20
    return 0;
}
@guiado
En tu computadora con gcc:
- Imprime la dirección de x con printf("%p", (void *)&x).
- Imprime las direcciones de v[0], v[1] y v[2] y observa que avanzan de 4 en 4.
- Escribe una función que reciba un puntero y duplique el valor apuntado.
- Desreferencia un puntero NULL y observa el segmentation fault.
@solo
Escribe una función que reciba un arreglo y su tamaño y devuelva, mediante dos punteros de salida, el mínimo y el máximo.
@proyecto
Implementa en C una lista enlazada con funciones para insertar, buscar, borrar y recorrer, usando punteros a nodos.
@errores
- Desreferenciar un puntero sin inicializar o NULL :: Inicializa siempre y comprueba antes de usar.
- Confundir p + 1 con avanzar un byte :: Avanza un elemento del tipo apuntado.
- Devolver la dirección de una variable local :: Deja de existir al salir de la función.
@terminos
- pointer :: puntero :: Variable que guarda una dirección.
- dereference :: desreferenciar :: Acceder al valor apuntado.
- address-of operator :: operador de dirección :: & obtiene la dirección.
- segmentation fault :: violación de segmento :: Acceso a memoria no permitida.
@resumen
- & obtiene la dirección; * accede al valor.
- a[i] es *(a + i); la aritmética avanza por elementos.
- Punteros para modificar variables del llamante.
@recursos
- Punteros en C (Beej's Guide, en inglés) :: https://beej.us/guide/bgc/
@quiz
? ¿Qué guarda un puntero?
* Una dirección de memoria
- Un valor siempre entero
- Una copia de otra variable
~ Apunta a otra variable.
? ¿A qué equivale a[i] en C?
* *(a + i)
- &a + i
- a * i
~ Aritmética de punteros.
? ¿Qué pasa al desreferenciar NULL?
* Un fallo de segmentación
- Devuelve 0
- Crea memoria nueva
~ No apunta a nada válido.

# Memoria dinámica y errores de memoria | 55 | punteros-asignador-de-memoria,punteros-detectar-fugas
@objetivos
- Reservar y liberar memoria con malloc y free
- Reconocer fugas, doble liberación y uso tras liberar
- Detectar errores con AddressSanitizer y Valgrind
@explica
La **pila** guarda variables locales con tamaño conocido al compilar y se libera sola. Cuando el tamaño se conoce al ejecutar, se pide al **montón** (*heap*):

- `malloc(n)` reserva n bytes y devuelve un puntero, o `NULL` si no hay memoria. **Comprueba siempre el resultado.**
- `calloc` reserva y pone a cero; `realloc` cambia el tamaño.
- `free(p)` devuelve la memoria. Después, pon `p = NULL`.

Los errores clásicos, responsables de una gran parte de las vulnerabilidades graves del software:

- **Fuga de memoria**: reservar y no liberar. El programa crece hasta agotar la memoria.
- **Uso tras liberar** (*use-after-free*): usar un puntero después de `free`.
- **Doble liberación** (*double free*): llamar dos veces a `free` con el mismo puntero.
- **Desbordamiento de montón**: escribir más allá del bloque reservado.

Herramientas: **AddressSanitizer** (`-fsanitize=address`) y **Valgrind** detectan estos errores al ejecutar. Lenguajes como **Rust** los impiden al compilar con su sistema de propiedad, por eso Linux, Windows y Android lo están adoptando.

El software de vuelo de la NASA (regla 3 del Poder de 10) prohíbe la memoria dinámica después de la inicialización: toda la memoria se reserva al arrancar, y así es imposible quedarse sin ella o fragmentarla durante la misión.
@sirve
Para trabajar con datos de tamaño variable en C y para entender por qué existen los recolectores de basura y lenguajes como Rust.
@porque
Microsoft y Google han informado de que alrededor del 70 % de sus vulnerabilidades graves son errores de seguridad de memoria.
@como
malloc gestiona una lista de bloques libres dentro del montón. Pide memoria al sistema operativo en trozos grandes y los reparte; al liberar, une bloques vecinos para reducir la fragmentación.
@diario
Pedir prestados libros a la biblioteca: si no los devuelves, la biblioteca se vacía (fuga); si devuelves el mismo libro dos veces, el registro se corrompe (doble liberación).
@codigo c
#include <stdlib.h>
#include <stdio.h>
int main(void) {
    size_t n = 1000;
    int *datos = malloc(n * sizeof *datos); ## Reserva en el montón.
    if (datos == NULL) return 1; ## Comprueba siempre.
    for (size_t i = 0; i < n; i++) datos[i] = (int)i;
    printf("%d\n", datos[999]);
    free(datos); ## Devuelve la memoria.
    datos = NULL; ## Evita usarla por error después.
    return 0;
}
@guiado
En tu computadora con gcc (en Linux o WSL para Valgrind):
- Compila el ejemplo con -fsanitize=address -g y ejecútalo.
- Quita el free y vuelve a ejecutar: lee el informe de fuga.
- Añade un segundo free(datos) antes de poner NULL y observa el aviso de doble liberación.
- Ejecuta el programa con valgrind --leak-check=full.
@solo
Escribe un arreglo dinámico en C (como un vector) que duplique su capacidad con realloc al llenarse, sin fugas según Valgrind.
@proyecto
Implementa un asignador de memoria de bloques fijos (memory pool) que reserve toda su memoria al arrancar y reparta bloques sin malloc durante la ejecución, con pruebas de fugas y de doble liberación.
@errores
- No comprobar si malloc devolvió NULL :: Comprueba y gestiona la falta de memoria.
- Usar un puntero después de free :: Ponlo a NULL al liberar.
- Liberar memoria que no reservaste con malloc :: Libera solo lo que reservaste, una vez.
@terminos
- heap :: montón :: Zona de memoria para reservas dinámicas.
- memory leak :: fuga de memoria :: Memoria reservada que nunca se libera.
- use-after-free :: uso tras liberar :: Acceder a memoria ya liberada.
- double free :: doble liberación :: Liberar dos veces el mismo bloque.
- memory safety :: seguridad de memoria :: Garantía de que no hay accesos inválidos.
@resumen
- malloc y free, comprobando NULL y poniendo a NULL tras liberar.
- Fugas, uso tras liberar y doble liberación son los errores clásicos.
- AddressSanitizer y Valgrind los detectan; Rust los impide.
@recursos
- Valgrind :: https://valgrind.org/
- The Rust Book: propiedad (en español, comunidad) :: https://book.rustlang-es.org/
@quiz
? ¿Qué devuelve malloc si no hay memoria?
* NULL
- 0 bytes reservados sin aviso
- Un error que detiene el programa siempre
~ Hay que comprobarlo.
? ¿Qué es una fuga de memoria?
* Memoria reservada que nunca se libera
- Leer memoria ajena
- Un puntero NULL
~ El programa crece sin parar.
? ¿Por qué el software de vuelo evita malloc durante la misión?
* Para no quedarse sin memoria ni fragmentarla
- Porque malloc no existe en las naves
- Porque es ilegal
~ Regla 3 del Poder de 10.

@examen
? ¿Qué operador obtiene la dirección de una variable?
* &
- *
- ->
~ & es el operador de dirección.
? Si p apunta a un int de 4 bytes en 0x1000, ¿a dónde apunta p + 2?
* 0x1008
- 0x1002
- 0x1004
~ Avanza dos elementos de 4 bytes.
? ¿Qué error es usar un puntero después de free?
* Uso tras liberar
- Fuga de memoria
- Desbordamiento de entero
~ Use-after-free.
? ¿Qué herramienta detecta errores de memoria al compilar con -fsanitize=address?
* AddressSanitizer
- Prettier
- npm audit
~ Instrumenta los accesos a memoria.
? ¿Qué lenguaje impide los errores de memoria al compilar?
* Rust
- JavaScript
- Python
~ Su sistema de propiedad.

=== c-para-sistemas-embebidos
# Bits y registros de hardware | 50 | embebidos-manipular-un-registro,embebidos-extraer-un-campo-de-bits
@objetivos
- Encender, apagar, alternar y leer bits con máscaras
- Entender cómo se controla el hardware mediante registros mapeados en memoria
- Usar volatile y tipos de ancho fijo correctamente
@explica
Un **sistema embebido** es una computadora dentro de otro aparato: lavadoras, coches, marcapasos, satélites. Suele ser un **microcontrolador** con poca memoria (kilobytes) y sin sistema operativo o con uno de **tiempo real**.

El hardware se controla mediante **registros mapeados en memoria**: direcciones especiales donde escribir o leer un bit enciende un LED, arranca un motor o lee un sensor. Las operaciones con bits son el idioma del hardware:

- **Encender** el bit n: `reg |= (1u << n);`
- **Apagar** el bit n: `reg &= ~(1u << n);`
- **Alternar** el bit n: `reg ^= (1u << n);`
- **Leer** el bit n: `(reg >> n) & 1u`
- **Leer un campo** de varios bits: `(reg >> inicio) & ((1u << ancho) - 1)`

Los registros de hardware se declaran **`volatile`**: le dice al compilador que el valor puede cambiar por sí solo (lo cambia el hardware) y que no debe optimizar las lecturas. Se usan tipos de ancho fijo (`uint8_t`, `uint32_t`) porque cada bit tiene un significado físico.
@sirve
Para programar microcontroladores (Arduino, ESP32, STM32), drones, robots, dispositivos médicos y sistemas de vuelo.
@porque
Un microcontrolador no tiene memoria para abstracciones: trabajar directamente con bits es la forma más rápida y precisa de controlar el hardware.
@como
Cuando la CPU escribe en una dirección mapeada, el bus de memoria no lleva el dato a la RAM sino al periférico (el controlador de pines, el temporizador, el puerto serie), que reacciona en el siguiente ciclo de reloj.
@diario
El cuadro de interruptores de una casa: cada interruptor (bit) controla una luz, y el panel completo (registro) dice el estado de todas.
@codigo c
#include <stdint.h>
#define GPIO_SALIDA (*(volatile uint32_t *)0x40020014u) ## Registro en una dirección fija.
#define LED 5u
void encender_led(void) { GPIO_SALIDA |= (1u << LED); } ## Enciende solo el bit 5.
void apagar_led(void) { GPIO_SALIDA &= ~(1u << LED); } ## Apaga solo el bit 5.
uint32_t leer_campo(uint32_t reg, unsigned inicio, unsigned ancho) {
    return (reg >> inicio) & ((1u << ancho) - 1u); ## Extrae varios bits.
}
@guiado
Practica las operaciones con bits (en C con gcc, o en el editor libre con JavaScript).
- Parte de un registro con valor 0 y enciende los bits 0, 3 y 7; imprime el resultado en binario.
- Apaga el bit 3 y alterna el bit 0.
- Extrae los bits 4 a 6 del valor 0b11010110.
- Si tienes un Arduino o un simulador como Wokwi, enciende un LED escribiendo directamente en su registro.
@solo
Diseña la distribución de bits de un registro de estado de un dron (batería baja, GPS listo, motores armados, modo de vuelo de 2 bits) y escribe las funciones para leer y modificar cada campo.
@proyecto
Programa en un simulador de microcontrolador (por ejemplo Wokwi) un semáforo controlado por registros, con un botón de peatones leído por bits y sin usar las funciones de alto nivel de la placa.
@errores
- Usar = en lugar de |= al encender un bit :: Borrarías el resto de bits del registro.
- Olvidar volatile en registros de hardware :: El compilador podría eliminar lecturas necesarias.
- Desplazar enteros con signo :: Usa enteros sin signo (1u) para operar con bits.
@terminos
- embedded system :: sistema embebido :: Computadora integrada en otro aparato.
- microcontroller :: microcontrolador :: Procesador, memoria y periféricos en un chip.
- memory-mapped register :: registro mapeado en memoria :: Dirección que controla un periférico.
- bit mask :: máscara de bits :: Patrón para seleccionar bits.
- volatile :: volátil :: Valor que puede cambiar fuera del programa.
@resumen
- |= enciende, &= ~ apaga, ^= alterna, >> y & leen.
- El hardware se controla escribiendo en direcciones especiales.
- volatile y tipos de ancho fijo en los registros.
@recursos
- Wokwi, simulador de microcontroladores :: https://wokwi.com/
- Operadores a nivel de bits en Wikipedia :: https://es.wikipedia.org/wiki/Operador_a_nivel_de_bits
@quiz
? ¿Cómo se enciende el bit n de reg sin tocar los demás?
* reg |= (1u << n)
- reg = (1u << n)
- reg &= (1u << n)
~ OR con la máscara.
? ¿Para qué sirve volatile?
* Para indicar que el valor puede cambiar fuera del programa
- Para hacer la variable constante
- Para guardarla en el disco
~ El compilador no optimiza sus lecturas.
? ¿Qué hace reg &= ~(1u << n)?
* Apaga el bit n
- Enciende el bit n
- Invierte todos los bits
~ AND con la máscara invertida.

# Tiempo real, memoria estática y MISRA C | 55 | embebidos-bufer-circular,embebidos-suma-de-verificacion
@objetivos
- Entender los sistemas de tiempo real y sus plazos
- Diseñar con memoria estática y búferes circulares
- Conocer los estándares de codificación segura MISRA C y el del JPL
@explica
En un **sistema de tiempo real** un resultado correcto que llega tarde es un resultado incorrecto. El control de un airbag debe reaccionar en milisegundos, siempre.

- **Tiempo real estricto** (*hard real-time*): incumplir un plazo es un fallo grave (frenos, control de vuelo).
- **Tiempo real flexible** (*soft*): incumplirlo degrada la calidad (vídeo).

Un **RTOS** (sistema operativo de tiempo real, como FreeRTOS o VxWorks, usado en varios róveres de Marte) planifica tareas por **prioridad** con tiempos predecibles. Las **interrupciones** permiten que el hardware avise al instante; su código debe ser mínimo.

Para que el tiempo y la memoria sean predecibles:

- **Memoria estática**: todo se reserva al arrancar; nada de `malloc` durante la ejecución.
- **Búferes circulares** de tamaño fijo para comunicar interrupciones y tareas: escribir y leer son O(1) y nunca reservan memoria.
- **Ciclos con límite** y sin recursión.
- **Sumas de verificación** y **CRC** para detectar datos corrompidos por ruido o radiación, y **perros guardianes** que reinician el sistema si se cuelga.

Los estándares de codificación hacen el código analizable: **MISRA C** (nacido en la industria del automóvil, usado en aviación, medicina y espacio) y el **JPL Institutional Coding Standard**, que incluye las reglas del Poder de 10. Herramientas de análisis estático comprueban su cumplimiento automáticamente.
@sirve
Para trabajar en automoción, aeroespacial, dispositivos médicos, robótica industrial o cualquier sistema donde el tiempo y la fiabilidad son requisitos.
@porque
En estos sistemas el peor caso es el que importa: no basta con que el programa sea rápido en promedio, debe cumplir su plazo siempre.
@como
Un planificador de prioridades fijas ejecuta siempre la tarea lista de mayor prioridad. Si una tarea de baja prioridad tiene un recurso que necesita una de alta, ocurre una inversión de prioridades, el fallo que sufrió la Mars Pathfinder; la herencia de prioridades lo resuelve.
@diario
Un controlador aéreo: no basta con dar la instrucción correcta, debe darla antes de que el avión llegue al punto de decisión.
@codigo c
#include <stdint.h>
#include <stdbool.h>
#define CAPACIDAD 64u ## Tamaño fijo, decidido al compilar.
static uint8_t datos[CAPACIDAD]; ## Memoria estática: sin malloc.
static uint32_t inicio = 0, cantidad = 0;
bool escribir(uint8_t x) { ## Llamada desde la interrupción del sensor.
    if (cantidad == CAPACIDAD) return false; ## Lleno: se informa, no se bloquea.
    datos[(inicio + cantidad) % CAPACIDAD] = x;
    cantidad++;
    return true;
}
@guiado
Diseña la recepción de telemetría de un satélite de juguete.
- Decide el tamaño del búfer circular según la velocidad de llegada y de procesado.
- Escribe en papel qué hace el sistema si el búfer se llena.
- Añade una suma de verificación a cada trama y descarta las corruptas.
- Lee cinco reglas de MISRA C o del estándar del JPL y explica qué error evita cada una.
@solo
Calcula el tiempo de respuesta en el peor caso de tres tareas con prioridades y duraciones dadas, y comprueba si cumplen sus plazos.
@proyecto
Construye en FreeRTOS (en un simulador o una placa ESP32) un sistema con tres tareas de distinta prioridad, un búfer circular entre la lectura de un sensor y su procesado, un perro guardián y registro de plazos incumplidos.
@errores
- Reservar memoria dinámica en el ciclo de control :: Reserva todo al arrancar.
- Hacer trabajo pesado dentro de una interrupción :: Guarda el dato en un búfer y procésalo en una tarea.
- Medir solo el tiempo medio :: Mide y garantiza el peor caso.
@terminos
- real-time system :: sistema de tiempo real :: Sistema con plazos que debe cumplir.
- RTOS :: sistema operativo de tiempo real :: Planificador predecible por prioridades.
- interrupt :: interrupción :: Aviso del hardware que detiene la tarea en curso.
- circular buffer :: búfer circular :: Cola de tamaño fijo que da la vuelta.
- MISRA C :: MISRA C :: Estándar de codificación segura en C.
@resumen
- Tiempo real: correcto y a tiempo, en el peor caso.
- Memoria estática, búferes circulares, ciclos acotados y perro guardián.
- MISRA C y el estándar del JPL hacen el código verificable.
@recursos
- FreeRTOS :: https://www.freertos.org/
- MISRA (en inglés) :: https://misra.org.uk/
- The Power of 10 (en inglés) :: https://spinroot.com/gerard/pdf/P10.pdf
@quiz
? ¿Qué caracteriza a un sistema de tiempo real estricto?
* Incumplir un plazo es un fallo grave
- Siempre es muy rápido en promedio
- No usa interrupciones
~ El plazo es parte de la corrección.
? ¿Por qué usar un búfer circular entre una interrupción y una tarea?
* Porque escribe y lee en O(1) sin reservar memoria
- Porque ordena los datos
- Porque comprime los datos
~ Tamaño fijo y operaciones constantes.
? ¿Qué es MISRA C?
* Un estándar de codificación segura en C
- Un compilador
- Un sistema operativo
~ Nació en la industria del automóvil.

@examen
? ¿Qué es un sistema embebido?
* Una computadora integrada en otro aparato
- Un servidor en la nube
- Un videojuego
~ Lavadoras, coches, satélites.
? ¿Cómo se alterna el bit n de un registro?
* reg ^= (1u << n)
- reg |= (1u << n)
- reg = ~reg
~ XOR invierte el bit.
? ¿Qué sistema operativo de tiempo real es de código abierto y muy usado?
* FreeRTOS
- Windows 11
- Ubuntu Desktop
~ Planifica tareas por prioridad.
? ¿Qué problema resolvió la herencia de prioridades en la Mars Pathfinder?
* La inversión de prioridades
- Un desbordamiento de búfer
- Una fuga de memoria
~ Una tarea de baja prioridad bloqueaba a una de alta.
? ¿Para qué sirve un perro guardián (watchdog)?
* Para reiniciar el sistema si el software deja de responder
- Para cifrar datos
- Para ahorrar batería
~ Recupera el sistema de un cuelgue.
