# GH-200: demos progresivos de GitHub Actions

Repositorio didáctico para impartir una clase de siete horas de GH-200 con una
aplicación web "Hola Mundo", demostraciones guiadas y siete laboratorios. El
plan reserva exactamente tres horas para actividades prácticas.

## Qué incluye

- Aplicación web estática e interactiva, preparada para GitHub Pages.
- Pruebas unitarias con el módulo `node:test`.
- Workflows de CI, CD, paquetes, eventos, administración y reutilización.
- Acciones locales de JavaScript, Docker y pasos compuestos.
- Uso de artefactos, caché, secretos, variables, contextos y environments.
- Ejemplos de `workflow_dispatch`, `schedule`, `repository_dispatch`,
  `push`, `pull_request`, `issues`, `release`, etiquetas y condiciones.
- Ejemplos para runners hospedados por GitHub y runners autohospedados.
- Uso didáctico de `GITHUB_TOKEN` y un PAT de alcance mínimo.

## Inicio rápido

Requisitos locales: Node.js 20 o superior.

```bash
npm ci
npm run check
npm start
```

La aplicación se publica localmente en `http://localhost:3000`.

## Ruta principal de demostraciones

| Archivo | Demostración | Desencadenadores | Conceptos principales |
| --- | --- | --- | --- |
| `01-basic-workflow.yml` | Estructura básica | Manual, push | YAML, jobs, steps, `uses`, `run`, `env`, contextos, condiciones |
| `02-ci.yml` | Integración continua | Push, pull request, manual | Matriz, pruebas, build, logs, caché npm, artefactos |
| `03-action-types.yml` | Tres tipos de acciones | Manual | JavaScript, Docker, composite, inputs y outputs |
| `04-cd-pages.yml` | Entrega continua | Push, etiqueta de PR, manual | Upload/download artifacts, caché, secretos, environments, Pages |
| `05a-publish-npm-package.yml` | Paquete npm | Release, manual | GitHub Packages, `GITHUB_TOKEN`, SemVer |
| `05b-publish-container.yml` | Imagen de contenedor | Tag, manual | GHCR, login, metadatos y publicación |
| `06-custom-actions.yml` | Acciones personalizadas | PR, manual | Pruebas de acciones locales, entradas, salidas y reutilización |
| `07-github-script.yml` | GitHub Script | Issue, manual | Octokit, comentarios, etiquetas y permisos |
| `08-reusable-node-ci.yml` | Workflow reutilizable | `workflow_call` | Inputs, outputs y lógica centralizada |
| `08b-call-reusable-ci.yml` | Consumidor reutilizable | PR, manual | Llamada a workflow y consumo de outputs |
| `09-events-contexts.yml` | Eventos y contextos | Manual, CRON, tag | Variables, contextos, condiciones y runners hospedados |
| `10-repository-dispatch.yml` | Evento externo | Manual, `repository_dispatch` | PAT, API, `client_payload` |
| `11-self-hosted-runner.yml` | Runner autohospedado | Manual | Etiquetas, variable de habilitación y fallback |
| `12-admin-workflows-cache.yml` | Administración | Manual | Habilitar/deshabilitar workflows y administrar cachés |
| `13-build-attestation.yml` | Procedencia de build | Manual | OIDC, atestaciones y cadena de suministro |

## Documentación

- [Guía del instructor](docs/GUIA-INSTRUCTOR.md)
- [Guía paso a paso de las demostraciones](docs/GUIA-DEMOS.md)
- [Laboratorios de los participantes](docs/LABORATORIOS.md)
- [Configuración del repositorio](docs/CONFIGURACION.md)
- [Mapa del contenido oficial](docs/MAPA-CONTENIDO.md)
- [Seguridad y optimización](docs/SEGURIDAD.md)
- [Solución de problemas](docs/TROUBLESHOOTING.md)

## Uso recomendado

1. Cree una copia del repositorio para la clase.
2. Complete la configuración de [secretos, variables y environments](docs/CONFIGURACION.md).
3. Ejecute `01-basic-workflow.yml` manualmente.
4. Avance por los workflows numerados y muestre el historial en la pestaña Actions.
5. Use ramas o pull requests para introducir errores controlados sin afectar `main`.

## Nota de seguridad

Los ejemplos usan etiquetas de versión mayores para que el YAML sea legible
durante la clase. En producción, revise cada acción y fíjela a un SHA completo
cuando el riesgo y las políticas de la organización lo requieran.

## Fuentes principales

- Microsoft Learn: <https://learn.microsoft.com/es-es/training/paths/github-actions/>
- Microsoft Learn, parte 2: <https://learn.microsoft.com/en-us/training/paths/github-actions-2/>
- Certificación GitHub Actions: <https://learn.microsoft.com/en-us/credentials/certifications/github-actions/>
- Guía de estudio GH-200: <https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200>
- Curso GH-200T00-A: <https://learn.microsoft.com/en-us/training/courses/gh-200t00>
- Portal oficial de ejercicios: <https://microsoftlearning.github.io/mslearn-github/>
- Repositorio de ejercicios: <https://github.com/MicrosoftLearning/mslearn-github>
- Presentación del curso: `GH-200T00-Powerpoint_01.es-ES_FINAL.pptx`
