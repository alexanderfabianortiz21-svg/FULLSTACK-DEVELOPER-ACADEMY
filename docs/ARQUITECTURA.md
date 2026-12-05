# Arquitectura

| Carpeta | Responsabilidad |
| --- | --- |
| `apps/web` | React, Vite, Tailwind, React Router, Zustand (solo la sesión) |
| `apps/api` | Express, Prisma/PostgreSQL, sesiones, progreso, sandbox, profesor IA |
| `packages/content` | Plan de estudios, lecciones, ejercicios y proyectos |
| `packages/flow` | Pseudocódigo: analizador, ejecución, diagrama y traducción a JavaScript |

## Decisiones

- **El servidor decide el progreso.** El navegador nunca recibe respuestas correctas, pruebas ocultas ni soluciones antes de tiempo. Los accesos a lecciones, ejercicios y exámenes se comprueban en la API.
- **Dominio de un módulo:** lecciones completas, ejercicios obligatorios resueltos y examen aprobado. El certificado exige además la evaluación final de la etapa.
- **Tiempo de estudio:** solo se cuenta con la pestaña visible y actividad reciente.

## Seguridad

- Contraseñas con scrypt; sesión en cookie HttpOnly y SameSite=Lax. Las escrituras exigen que `Origin` coincida con `WEB_ORIGIN`.
- El código del estudiante corre en un `worker_thread` sin variables de entorno, con límites de tiempo y memoria: JavaScript y TypeScript en QuickJS (WebAssembly), SQL en PGlite efímero. Nunca toca la base real.
- Python corre en Pyodide (WebAssembly) dentro de un proceso aparte lanzado con el modelo de permisos de Node: solo puede leer los archivos de Pyodide, no puede escribir, crear procesos ni generar código JavaScript desde texto, y el módulo `js` de Python no da acceso al proceso.
- La vista previa HTML usa un `iframe` con `sandbox` vacío: no ejecuta scripts.
- CSP con Helmet, límites de frecuencia y validación con Zod.
- Los límites de frecuencia viven en memoria: con varias réplicas hace falta un almacén compartido. Para un despliegue abierto a desconocidos, limita también CPU y memoria del contenedor.
- El profesor usa un modelo local con Ollama (gratis) o Claude (de pago), según la configuración de administración. La dirección de Ollama y la clave de Anthropic solo existen en el servidor. El contexto que recibe el modelo incluye el progreso del estudiante y el ejercicio abierto, nunca la solución.
- La calidad del modelo local es menor que la de Claude: puede equivocarse con más frecuencia o dar la solución aunque se le pida guiar.

## Límites conocidos

- Los ejercicios de React, backend, bases de datos no relacionales, Git, DevOps, nube, seguridad e IA practican su lógica en JavaScript, no dentro de esas herramientas; ellas se practican en los proyectos.
- Las etapas 0 a 6 tienen una lección por módulo (dos en algoritmos) y las etapas 7 a 15, tres. Las etapas 16 a 20 (Python, algoritmos, ciencias de la computación, ingeniería de software y software de misión crítica) tienen dos por módulo, igual que las etapas 21 (matemáticas, ejercicios en Python) y 22 (lenguaje C). Los ejercicios de C simulan en JavaScript la memoria, los punteros y los bits; el C real se compila con gcc en las lecciones guiadas, porque el sandbox no incluye un compilador de C. Un archivo de lecciones puede añadir un bloque @examen a un módulo que ya tiene examen: sus preguntas se suman al examen existente.
- No hay verificación de correo ni recuperación de contraseña: requieren un proveedor de correo.
- Los proyectos los revisa una persona administradora.
