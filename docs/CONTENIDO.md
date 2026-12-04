# Contenido

Se puede editar desde **Administración → Contenido** o en `packages/content`. Lo editado en administración queda marcado y `db:seed` no lo sobrescribe.

## Lecciones (`packages/content/lecciones/*.md`)

```
=== slug-del-modulo
# Título | minutos | ejercicio-1,ejercicio-2
@objetivos      lista con "- "
@explica        Markdown
@sirve @porque @como @diario
@codigo js      opcional; cada línea puede llevar " ## explicación"
@guiado         introducción y pasos con "- "
@solo @proyecto
@errores        - error :: corrección
@terminos       - inglés :: español :: definición
@resumen        lista
@recursos       - título :: URL (opcional)
@quiz           preguntas
@examen         examen del módulo; si el módulo ya tiene examen en otro archivo, las preguntas se suman
```

Cada sección empieza en su propia línea y su texto va debajo. Preguntas:

```
? Pregunta
* Respuesta correcta (solo una)
- Respuesta incorrecta
~ Por qué
```

## Ejercicios (`packages/content/src`)

`types.ts` contiene las fábricas `group(...)`. La dificultad va de `a` (absoluto) a `r` (profesional) y `!` marca los obligatorios.

Después de cualquier cambio: `npm run verify:content && npm run db:seed`.
