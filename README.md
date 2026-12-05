# FullStack Developer Academy

Academia en español para aprender desarrollo Full-Stack desde cero: 21 etapas, 66 módulos, 130 lecciones, 467 ejercicios que se ejecutan de verdad (JavaScript, TypeScript, HTML y CSS, SQL y Python), exámenes, 30 proyectos, certificados, profesor con Claude y panel de administración.

## Empezar

Necesitas Node.js 22 o posterior y PostgreSQL instalado (el script usa su propio clúster en el puerto 54329, sin tocar tu servicio).

```bash
npm install
cp .env.example .env      # define ADMIN_EMAIL y ADMIN_PASSWORD para crear la cuenta administradora
npm run db:start
npm run db:migrate
npm run db:seed
npm run dev               # http://localhost:5173
```

Si ya tienes un servidor PostgreSQL, cambia `DATABASE_URL` y omite `db:start`.

### Profesor IA

Por defecto es **gratuito**: usa un modelo abierto en tu propio equipo con [Ollama](https://ollama.com).

```bash
ollama pull gemma3:4b      # unos 3,3 GB; va bien con una GPU de 6 GB o con 16 GB de RAM
```

Si tu equipo es más potente, prueba `qwen3:8b` o `gemma3:12b` y cámbialo en **Administración → Profesor IA**. Ahí también puedes pasar a Claude, que da mejores explicaciones pero cobra por uso: necesita `ANTHROPIC_API_KEY` en `.env` y saldo en https://platform.claude.com.

Para probar el profesor con el modelo real: `PROFESOR_REAL=1 npm run test:e2e`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Compila cliente y frontend |
| `npm run typecheck` | Revisa los tipos de los cuatro paquetes |
| `npm test` | Pruebas de API y del intérprete (base `fda_test`) |
| `npm run test:e2e` | Pruebas en navegador sobre la compilación; antes ejecuta `build` y `npx playwright install chromium` |
| `npm run verify:content` | Ejecuta la solución de cada ejercicio y revisa la coherencia del contenido |
| `npm run db:stop` | Detiene la base local |

## Producción

Pon en `.env`: `POSTGRES_PASSWORD`, `PUBLIC_ORIGIN` (URL exacta con https), `ADMIN_EMAIL`, `ADMIN_PASSWORD` y, si quieres, `ANTHROPIC_API_KEY`. El contenedor busca Ollama en el equipo anfitrión; cámbialo con `OLLAMA_URL_DOCKER`.

```bash
docker compose up --build -d   # http://localhost:4000
```

Sirve la aplicación detrás de un proxy con HTTPS y pon `TRUST_PROXY=1` si hay exactamente un proxy delante. Haz copias con `pg_dump`. El contenedor migra e importa contenido al arrancar; lo editado desde administración no se sobrescribe.

Más: [arquitectura y seguridad](docs/ARQUITECTURA.md), [cómo escribir contenido](docs/CONTENIDO.md).
