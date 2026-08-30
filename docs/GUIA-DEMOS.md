# Guía paso a paso de las demostraciones

## Demo 1: estructura básica

Archivo: `.github/workflows/01-basic-workflow.yml`

1. Abra el archivo y localice `name`, `run-name`, `on`, `permissions`, `env`,
   `jobs`, `runs-on` y `steps`.
2. Ejecute **Run workflow** y cambie el input `name`.
3. Abra el job y muestre cómo los contextos se pasan mediante variables de
   entorno para evitar interpolaciones inseguras en el shell.
4. Modifique `src/index.html` para activar el evento `push`.
5. Compare la ejecución manual con la ejecución por evento.

Variación: agregue temporalmente un segundo job con `needs: explore`.

## Demo 2: CI y pruebas

Archivo: `.github/workflows/02-ci.yml`

### Parte A: build

1. Muestre la matriz Node.js 20/22.
2. Explique `fail-fast: false`.
3. Ejecute el workflow manualmente.
4. Compare los jobs y la restauración de caché.
5. Descargue el artefacto de la aplicación.

### Parte B: pruebas y depuración

1. En una rama, cambie una expectativa de `test/greeting.test.js`.
2. Abra un pull request y espere el error.
3. Abra el paso `Ejecutar pruebas`.
4. Muestre el log, el comando que falló y la aserción.
5. Corrija el test y confirme el cambio.
6. Muestre la nueva ejecución y el artefacto del reporte.

Variación: active los secretos `ACTIONS_RUNNER_DEBUG` y
`ACTIONS_STEP_DEBUG` solo en un repositorio de práctica.

## Demo 3: acciones JavaScript, Docker y composite

Archivo: `.github/workflows/03-action-types.yml`

1. Revise los tres archivos `action.yml`.
2. Muestre el runtime `node20`, `docker` y `composite`.
3. Ejecute el workflow con el mismo input.
4. Compare tiempos de inicio, logs y outputs.
5. Abra el resumen del job.

Preguntas para el grupo:

- ¿Cuál opción usarían para una herramienta que necesita un sistema operativo
  controlado?
- ¿Cuál opción usarían para agrupar checkout, setup y comandos?
- ¿Cuál opción ofrece menor tiempo de inicio?

## Demo 4: CD, artefactos, caché, secretos y environments

Archivo: `.github/workflows/04-cd-pages.yml`

1. Configure `APP_ENV`, `DEMO_SECRET`, `demo-staging` y GitHub Pages.
2. Ejecute el workflow manualmente.
3. En build, muestre la clave de caché y `cache-hit`.
4. Muestre que el secreto solo se comprueba; nunca se imprime.
5. Abra el artefacto `pages-dist`.
6. Apruebe el environment `demo-staging`.
7. En deploy, muestre que otro job descarga el artefacto.
8. Abra la URL del environment `github-pages`.
9. Cree un pull request, agregue la etiqueta `demo-deploy` y explique por qué
   el workflow compila pero no despliega.

Variación: cambie `retention-days` y revise la administración de artefactos.

## Demo 5: GitHub Packages

Archivos:

- `.github/workflows/05a-publish-npm-package.yml`
- `.github/workflows/05b-publish-container.yml`

### npm

1. Revise `packages/greeting/package.json`.
2. Ejecute `npm pack --dry-run ./packages/greeting`.
3. Ejecute el workflow con una versión que no exista.
4. Muestre el permiso `packages: write`.
5. Abra la página del paquete publicado.

### GHCR

1. Revise el `Dockerfile` multi-stage.
2. Ejecute el workflow o cree un tag `package-v1.0.0`.
3. Muestre login, metadatos, tags y publicación.
4. Revise la visibilidad del paquete y sus permisos.

## Demo 6: acciones personalizadas

Archivo: `.github/workflows/06-custom-actions.yml`

1. Cambie el texto predeterminado de la acción JavaScript en una rama.
2. Abra un pull request.
3. Muestre que el workflow se activa por cambios bajo `.github/actions/**`.
4. Revise entradas y salidas.
5. Explique cómo mover una acción a su propio repositorio para publicarla.
6. Compare etiqueta mayor, etiqueta exacta y SHA completo.

## Demo 7: GitHub Script

Archivo: `.github/workflows/07-github-script.yml`

1. Cree una incidencia con la plantilla.
2. Observe el trigger `issues: opened`.
3. Revise la creación o reutilización de la etiqueta.
4. Muestre el comentario creado por Octokit.
5. Vuelva a ejecutar manualmente usando el número de la incidencia.

## Demo 8: workflows reutilizables

Archivos:

- `.github/workflows/08-reusable-node-ci.yml`
- `.github/workflows/08b-call-reusable-ci.yml`

1. Muestre `workflow_call`, inputs y outputs.
2. Ejecute el caller.
3. Abra primero el job consumidor y después la ejecución reutilizada.
4. Cambie `node_version` desde el caller.
5. Explique la diferencia entre un workflow reutilizable y una acción
   composite.

## Demo 9: eventos, CRON, variables y contextos

Archivo: `.github/workflows/09-events-contexts.yml`

1. Ejecute manualmente en Ubuntu, Windows y macOS.
2. Compare `runner.os` y `runner.arch`.
3. Cree un tag `demo-contexts`.
4. Explique que CRON se evalúa en UTC.
5. Active `ENABLE_SCHEDULE=true` solo cuando desee permitir la ejecución
   programada.

## Demo 10: repository_dispatch y PAT

Archivo: `.github/workflows/10-repository-dispatch.yml`

1. Configure `DEMO_PAT`.
2. Ejecute manualmente el workflow.
3. Muestre la llamada `createDispatchEvent`.
4. Espere la segunda ejecución con evento `repository_dispatch`.
5. Abra el `client_payload`.
6. Compare este patrón con una integración externa que llama la API REST.

## Demo 11: runner autohospedado

Archivo: `.github/workflows/11-self-hosted-runner.yml`

1. Ejecute con `ENABLE_SELF_HOSTED=false`.
2. Muestre el fallback hospedado por GitHub.
3. Registre un runner aislado con la etiqueta `gh200`.
4. Cambie la variable a `true`.
5. Ejecute y muestre `runner.name`, `runner.os` y `runner.arch`.
6. Desactive la variable al terminar.

## Demo 12: administrar workflows y cachés

Archivo: `.github/workflows/12-admin-workflows-cache.yml`

1. Ejecute `list-caches`.
2. Ejecute `delete-demo-caches` con el prefijo `gh200-demo-`.
3. Deshabilite `09-events-contexts.yml`.
4. Compruebe su estado en la pestaña Actions.
5. Vuelva a habilitarlo.
6. Compare este método con la interfaz y con `gh workflow disable/enable`.

## Demo 13: seguridad de la cadena de suministro

Archivo: `.github/workflows/13-build-attestation.yml`

1. Revise `id-token: write` y `attestations: write`.
2. Ejecute el workflow manualmente.
3. Muestre el artefacto `hello-app.tgz`.
4. Revise la atestación de procedencia.
5. Explique que el token OIDC es temporal y no se guarda como secreto.
6. Compare una atestación con una firma, un hash y un artefacto normal.
