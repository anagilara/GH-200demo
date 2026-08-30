# Guía del instructor: GH-200

## Propósito

Esta guía convierte los siete módulos y ejercicios de GH-200 en una secuencia
de demostraciones conectadas. La misma aplicación "Hola Mundo" evoluciona desde
un workflow mínimo hasta CI, CD, paquetes, acciones personalizadas y
administración empresarial.

La guía también incorpora la estructura de habilidades vigente desde enero de
2026. El examen agrupa los objetivos en cinco dominios: creación y
administración de workflows; consumo y solución de problemas; creación y
mantenimiento de acciones; administración empresarial; seguridad y
optimización.

## Distribución de las siete horas

La agenda suma 420 minutos. Los laboratorios suman exactamente 180 minutos.

| Tiempo | Actividad | Instructor | Laboratorio |
| --- | --- | ---: | ---: |
| 00:00-00:20 | Bienvenida, arquitectura del repositorio y preparación | 20 min | 0 min |
| 00:20-01:10 | Módulo 1: estructura, eventos y tipos de acciones | 30 min | 20 min |
| 01:10-02:15 | Módulo 2: CI, pruebas, caché, artefactos y logs | 30 min | 35 min |
| 02:15-02:25 | Pausa | 10 min | 0 min |
| 02:25-03:25 | Módulo 3: CD, secrets, environments y condiciones | 30 min | 30 min |
| 03:25-04:05 | Módulo 4: GitHub Script y Octokit | 20 min | 20 min |
| 04:05-04:50 | Módulo 5: GitHub Packages y GHCR | 20 min | 25 min |
| 04:50-05:00 | Pausa | 10 min | 0 min |
| 05:00-06:00 | Módulo 6: acciones personalizadas | 30 min | 30 min |
| 06:00-06:40 | Módulo 7: reutilización, runners, secretos y administración | 20 min | 20 min |
| 06:40-07:00 | Recapitulación, preguntas y siguiente práctica | 20 min | 0 min |
| **Total** |  | **240 min** | **180 min** |

## Preparación antes de la clase

1. Publique el repositorio como público para evitar consumo innecesario de
   minutos privados durante las demostraciones.
2. Ejecute `npm run check`.
3. Habilite GitHub Pages con GitHub Actions como origen.
4. Cree los environments `demo-staging` y `github-pages`.
5. Configure la variable `APP_ENV=classroom`.
6. Cree el secreto opcional `DEMO_SECRET`.
7. Para las demostraciones administrativas, cree `DEMO_PAT` con alcance solo
   al repositorio de la clase y expiración corta.
8. Cree la etiqueta `demo-deploy` o permita que se cree durante la clase.
9. Mantenga `ENABLE_SCHEDULE=false` y `ENABLE_SELF_HOSTED=false` hasta la
   demostración correspondiente.
10. Abra una rama `instructor-demo` para introducir errores de forma segura.

## Secuencia narrativa

### Módulo 1: de YAML a automatización

Use `01-basic-workflow.yml` para identificar `name`, `on`, `permissions`,
`env`, `jobs`, `runs-on`, `steps`, `uses`, `run` e `if`. Ejecute el workflow
manualmente y después modifique un archivo de `src/` para contrastar
`workflow_dispatch` con `push`.

Continúe con `03-action-types.yml`. Abra los tres archivos `action.yml` antes
de ejecutar el workflow. Compare:

- JavaScript: inicio rápido y ejecución directa en el runner.
- Docker: entorno controlado y mayor costo de inicialización.
- Composite: agrupación de pasos y acciones existentes.

Resultado esperado: el resumen de la ejecución muestra tres saludos generados
por implementaciones diferentes.

### Módulo 2: CI en dos partes

Primera parte: muestre el job de matriz de `02-ci.yml`, el checkout, la
configuración de Node.js y el build.

Segunda parte: muestre las pruebas y provoque un error controlado en una rama:

1. Cambie una expectativa en `test/greeting.test.js`.
2. Abra un pull request.
3. Revise el job fallido y expanda el paso de pruebas.
4. Corrija la expectativa y vuelva a ejecutar.
5. Descargue los artefactos de pruebas y de la aplicación.

Explique `fail-fast: false`, la caché de npm, la retención del artefacto y
`concurrency.cancel-in-progress`.

### Módulo 3: CD con control

Use `04-cd-pages.yml` y siga el recorrido completo:

1. Build en un runner hospedado.
2. Restauración de caché mediante `actions/cache`.
3. Pruebas y compilación.
4. Comprobación de un secreto sin imprimirlo.
5. `upload-artifact` en el job de build.
6. Aprobación del environment `demo-staging`.
7. `download-artifact` en otro job.
8. Publicación del artefacto de Pages.
9. Despliegue con `deploy-pages`.

Después, agregue la etiqueta `demo-deploy` a un pull request para mostrar la
condición basada en etiquetas. El pull request crea el artefacto, pero no
despliega.

### Módulo 4: automatización de GitHub

Cree una incidencia con la plantilla del repositorio. `07-github-script.yml`
debe crear la etiqueta `gh-200-demo`, agregarla y publicar un comentario.

Abra el paso de GitHub Script y relacione `github`, `context` y `core` con el
cliente Octokit autenticado. Compare este enfoque con un script JavaScript
independiente.

### Módulo 5: paquetes

Ejecute primero `npm pack --dry-run ./packages/greeting` para separar el
concepto de paquete del proceso de publicación.

Use `05a-publish-npm-package.yml` para publicar en GitHub Packages. Destaque:

- Validación antes de publicar.
- Nombre de paquete con el ámbito del propietario.
- Versión SemVer.
- Permiso `packages: write`.
- Autenticación con `GITHUB_TOKEN`.

Use `05b-publish-container.yml` para mostrar el mismo patrón con GHCR:
login, metadatos, etiquetas y push de la imagen.

### Módulo 6: acciones personalizadas

Abra `.github/actions/javascript-greeting`, `.github/actions/docker-greeting`
y `.github/actions/composite-greeting`. Compare sus metadatos, entradas,
salidas y runtime.

Ejecute `06-custom-actions.yml` desde un pull request que cambie una acción.
Muestre cómo un cambio en una acción local se prueba antes de reutilizarlo.
Explique SemVer, etiquetas mayores y fijación por SHA para consumidores
externos.

### Módulo 7: administración empresarial

Combine cuatro minidemostraciones:

1. `08b-call-reusable-ci.yml`: centralización mediante `workflow_call`.
2. `09-events-contexts.yml`: variables, CRON, contextos y selección de runner.
3. `11-self-hosted-runner.yml`: etiquetas y habilitación controlada por
   variable.
4. `12-admin-workflows-cache.yml`: listar/eliminar cachés y
   habilitar/deshabilitar workflows mediante un PAT.

Termine con `10-repository-dispatch.yml` para mostrar una integración externa:
un workflow manual usa el PAT para emitir el evento y una segunda ejecución
procesa `client_payload`.

Como extensión de seguridad, ejecute `13-build-attestation.yml` para mostrar
permisos de `id-token`, OIDC y procedencia verificable de un artefacto.

## Mensajes clave para reforzar

- Un workflow debe solicitar los permisos mínimos necesarios.
- `GITHUB_TOKEN` es la primera opción; un PAT se reserva para casos en los que
  el token automático no puede iniciar o administrar el flujo requerido.
- Los secretos nunca deben imprimirse ni incorporarse a un artefacto público.
- Los runners autohospedados requieren aislamiento, actualización y control de
  acceso.
- Los environments agregan aprobación y separación de secretos.
- Las acciones externas deben revisarse y fijarse a versiones confiables.
- Los workflows reutilizables reducen duplicación; las acciones reutilizables
  encapsulan tareas.
- OIDC y las atestaciones reducen la dependencia de credenciales de larga
  duración y mejoran la procedencia del software.

## Plan de contingencia

- Si Pages no está disponible, detenga la demo después de descargar el
  artefacto `pages-dist`.
- Si Packages no permite publicar, use `npm pack --dry-run` y revise el job
  hasta el paso anterior a `npm publish`.
- Si no hay runner autohospedado, mantenga `ENABLE_SELF_HOSTED=false` y use el
  job de fallback para explicar el diseño.
- Si no se puede crear un PAT, muestre el YAML y ejecute solo las operaciones
  que usan `GITHUB_TOKEN`.
