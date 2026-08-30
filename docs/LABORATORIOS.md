# Laboratorios GH-200

Los siete laboratorios adaptados suman 180 minutos. Cada participante debe
trabajar en su propia copia del repositorio. El portal oficial de ejercicios
GH-200 enumera seis laboratorios; este plan agrega una séptima práctica para
cubrir el módulo de administración empresarial.

## Laboratorio 1: workflow básico (20 minutos)

Objetivo: crear y ejecutar un workflow con estructura mínima.

1. Cree `.github/workflows/lab-01.yml`.
2. Agregue `workflow_dispatch`.
3. Cree un job en `ubuntu-latest`.
4. Agregue checkout y un paso que muestre un saludo.
5. Agregue una variable de entorno y el contexto `github.actor`.
6. Ejecute el workflow.

Criterio de éxito: la ejecución finaliza correctamente y muestra el actor sin
imprimir información sensible.

Reto: agregue un paso que solo se ejecute manualmente.

## Laboratorio 2: CI con pruebas (35 minutos)

Objetivo: compilar y probar la aplicación.

1. Cree una rama de trabajo.
2. Copie la estructura esencial de `02-ci.yml`.
3. Configure una matriz con Node.js 20 y 22.
4. Use `actions/setup-node` con caché de npm.
5. Ejecute lint, pruebas y build.
6. Introduzca temporalmente un test con error.
7. Abra un pull request y diagnostique el log.
8. Corrija el test y publique el reporte como artefacto.

Criterio de éxito: ambos jobs de matriz pasan y el artefacto puede
descargarse.

## Laboratorio 3: CD controlado (30 minutos)

Objetivo: pasar un artefacto entre jobs y proteger el despliegue.

1. Cree el environment `demo-staging`.
2. Configure la variable `APP_ENV`.
3. Configure un secreto de demostración que no contenga información real.
4. Ejecute `04-cd-pages.yml`.
5. Identifique el job que carga el artefacto.
6. Apruebe el environment.
7. Identifique el job que descarga el artefacto.
8. Compruebe el sitio o, si Pages no está habilitado, revise `pages-dist`.

Criterio de éxito: el artefacto se transfiere entre jobs y el secreto no se
expone.

Reto: active el build de un pull request con la etiqueta `demo-deploy`.

## Laboratorio 4: GitHub Script (20 minutos)

Objetivo: automatizar una incidencia mediante Octokit.

1. Cree una incidencia.
2. Modifique el mensaje de comentario en una rama.
3. Ejecute el workflow con el número de la incidencia.
4. Agregue una segunda etiqueta mediante `addLabels`.
5. Revise los permisos del workflow.

Criterio de éxito: la incidencia recibe etiquetas y comentario.

## Laboratorio 5: paquetes (25 minutos)

Objetivo: preparar y, cuando los permisos lo permitan, publicar un paquete.

1. Revise `packages/greeting`.
2. Ejecute `npm pack --dry-run ./packages/greeting`.
3. Explique qué archivos se incluirán.
4. Revise `05a-publish-npm-package.yml`.
5. Ejecute una versión nueva.
6. Revise el paquete en GitHub Packages.

Alternativa sin publicación: detenga el ejercicio después de `npm pack
--dry-run` y documente los permisos requeridos.

Criterio de éxito: el paquete se valida y el participante explica el uso de
`GITHUB_TOKEN`.

## Laboratorio 6: acción personalizada (30 minutos)

Objetivo: crear una acción JavaScript con entrada y salida.

1. Copie `.github/actions/javascript-greeting` a una carpeta nueva.
2. Agregue un input `punctuation`.
3. Agregue el valor al saludo.
4. Exponga el saludo como output.
5. Cree un workflow de prueba.
6. Pruebe valores normales, vacíos y con espacios.
7. Documente el uso en un README.

Criterio de éxito: la acción se ejecuta localmente dentro del repositorio y
su output se usa en un paso posterior.

Reto: convierta dos pasos repetidos en una acción composite.

## Laboratorio 7: administración y reutilización (20 minutos)

Objetivo: aplicar controles empresariales básicos.

1. Ejecute `08b-call-reusable-ci.yml`.
2. Identifique inputs y outputs de `workflow_call`.
3. Ejecute `09-events-contexts.yml` en otro runner hospedado.
4. Mantenga `ENABLE_SELF_HOSTED=false` y revise el fallback.
5. Liste las cachés mediante `12-admin-workflows-cache.yml`, si `DEMO_PAT`
   está disponible.
6. Deshabilite y vuelva a habilitar un workflow de prueba.

Criterio de éxito: el participante distingue runner hospedado, runner
autohospedado, acción reutilizable y workflow reutilizable.

## Entrega de evidencias

Cada participante debe compartir:

- URL de su repositorio.
- Pull request con el laboratorio 2.
- Captura o vínculo de una ejecución correcta.
- Nombre del artefacto producido.
- Explicación breve de cuándo usar `GITHUB_TOKEN` y cuándo un PAT.
