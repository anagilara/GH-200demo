# Mapa entre el curso oficial y los demos

Fuente de referencia: `GH-200T00-Powerpoint_01.es-ES_FINAL.pptx`.

## Dominios de habilidades vigentes

La guía de estudio GH-200 vigente desde enero de 2026 organiza el examen en
cinco dominios:

| Dominio | Peso | Cobertura en el repositorio |
| --- | ---: | --- |
| Author and manage workflows | 20-25% | Workflows 01, 02, 04, 08, 09 y 10 |
| Consume and troubleshoot workflows | 15-20% | CI con error controlado, logs, artifacts, caché y administración |
| Author and maintain actions | 15-20% | Workflows 03 y 06; acciones JavaScript, Docker y composite |
| Manage GitHub Actions for the enterprise | 20-25% | Workflows 08, 11 y 12; runners, reutilización y secretos |
| Secure and optimize automation | 10-15% | Permisos mínimos, PAT, environments, caché, SHA, OIDC y atestaciones |

| Módulo y ejercicio del curso | Referencia de la presentación | Demo del repositorio | Cobertura |
| --- | --- | --- | --- |
| 1. Automatización de tareas; crear y ejecutar un workflow | Diapositivas 2, 7, 11, 24, 30 y 34 | `01-basic-workflow.yml`, `03-action-types.yml`, `10-repository-dispatch.yml` | Estructura YAML, tres tipos de acciones, runners, eventos, `repository_dispatch`, habilitar/deshabilitar |
| 2. CI; crear el workflow de CI | Diapositivas 36, 41-43, 57-77 y 82 | `02-ci.yml`, `08-reusable-node-ci.yml` | Node.js, matriz, pruebas, logs, variables, contextos, caché, artifacts y workflows reutilizables |
| 3. Crear e implementar una aplicación; despliegue web | Diapositivas 84-101 | `04-cd-pages.yml` | Triggers de CD, etiquetas, condiciones, secrets, environments, upload/download artifacts y Pages |
| 4. GitHub Script | Diapositivas 103-112 | `07-github-script.yml` | Octokit, `github`, `context`, `core`, issues, etiquetas y comentarios |
| 5. Publicar en GitHub Packages | Diapositivas 113-125 | `05a-publish-npm-package.yml`, `05b-publish-container.yml` | npm, GHCR, autenticación, `GITHUB_TOKEN`, tags y publicación |
| 6. Crear y publicar acciones personalizadas | Diapositivas 133-182 | `03-action-types.yml`, `06-custom-actions.yml` | Docker, JavaScript, composite, inputs, outputs, versionado, etiquetas y SHA |
| 7. Administración empresarial y secretos | Diapositivas 198-266 y 269 | `08b-call-reusable-ci.yml`, `09-events-contexts.yml`, `11-self-hosted-runner.yml`, `12-admin-workflows-cache.yml` | Reutilización, runners hospedados y autohospedados, scopes de secretos, PAT, cachés y administración |

## Siete ejercicios adaptados

1. Crear y ejecutar un workflow básico.
2. Crear, personalizar, probar y depurar CI.
3. Implementar una aplicación web con control de environment.
4. Automatizar una incidencia con GitHub Script.
5. Publicar un paquete en GitHub Packages.
6. Crear una acción personalizada de JavaScript.
7. Usar secretos y controles administrativos.

La ruta de aprendizaje tiene siete módulos. El portal `mslearn-github` enumera
seis laboratorios GH-200 con nombre propio; el séptimo ejercicio de este
repositorio adapta el módulo empresarial. Estos laboratorios son independientes
de los repositorios autocalificados oficiales. No modifique los workflows de
calificación de un ejercicio oficial.

## Recursos oficiales

- Ruta de aprendizaje: <https://learn.microsoft.com/es-es/training/paths/github-actions/>
- Ruta de aprendizaje, parte 2: <https://learn.microsoft.com/en-us/training/paths/github-actions-2/>
- Certificación: <https://learn.microsoft.com/en-us/credentials/certifications/github-actions/>
- Guía de estudio: <https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200>
- Curso: <https://learn.microsoft.com/en-us/training/courses/gh-200t00>
- Ejercicios: <https://microsoftlearning.github.io/mslearn-github/>
- Repositorio oficial: <https://github.com/MicrosoftLearning/mslearn-github>
- Primer ejercicio: <https://microsoftlearning.github.io/mslearn-github/Instructions/GH-200/01-exercise-hello-github-actions.html>
- Documentación de GitHub Actions: <https://docs.github.com/actions>

