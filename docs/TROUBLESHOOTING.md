# Solución de problemas

## El workflow no aparece

- Confirme que el archivo está bajo `.github/workflows/`.
- Valide la extensión `.yml` o `.yaml`.
- Revise la indentación.
- Confirme que el workflow no esté deshabilitado.
- Para `workflow_dispatch`, confirme que el archivo existe en la rama
  predeterminada.

## `npm ci` falla

- Confirme que `package.json` y `package-lock.json` están sincronizados.
- No edite manualmente una dependencia sin actualizar el lockfile.
- Revise la versión de Node.js.

## No se restaura la caché

- Compare la clave exacta y los `restore-keys`.
- Revise si cambió `package-lock.json`.
- Confirme el sistema operativo del runner.
- Use `list-caches` para revisar las claves existentes.

## No se encuentra el artefacto

- Confirme que el job de build terminó correctamente.
- Compare el nombre usado por upload y download.
- Revise la retención.
- Confirme que ambos jobs pertenecen a la misma ejecución.

## El environment no solicita aprobación

- Confirme que el job usa `environment: demo-staging`.
- Revise las reglas de protección y los reviewers.
- Algunas características dependen del plan y de la visibilidad del
  repositorio.

## GitHub Pages no despliega

- Configure Pages con GitHub Actions como origen.
- Revise los permisos `pages: write` e `id-token: write`.
- Confirme que el artefacto contiene `index.html`.
- Revise el environment `github-pages`.

## La publicación de npm falla

- Use una versión que no exista.
- Confirme `packages: write`.
- Revise el scope del paquete.
- Confirme que el token tiene acceso al repositorio y al paquete.

## La publicación de GHCR falla

- Confirme el login en `ghcr.io`.
- Revise que el nombre de imagen esté en minúsculas.
- Confirme `packages: write`.
- Revise la política de paquetes de la organización.

## `repository_dispatch` no genera otra ejecución

- Confirme que `DEMO_PAT` existe.
- Revise permisos **Actions: Read and write** y **Contents: Read and write**.
- Confirme que `event_type` coincide con `gh200-demo`.
- Revise el repositorio seleccionado al crear el PAT.

## El runner autohospedado queda en espera

- Confirme que el runner está en línea.
- Revise las etiquetas `self-hosted`, `linux`, `x64` y `gh200`.
- Confirme que el repositorio tiene acceso al runner o al grupo.
- Desactive `ENABLE_SELF_HOSTED` si la demostración no está preparada.

## El secreto aparece vacío

- Confirme el ámbito: repositorio, environment u organización.
- Confirme que el job declaró el environment correcto.
- Los secretos no se pasan automáticamente a workflows de forks.
- No intente imprimir el secreto para diagnosticarlo.

