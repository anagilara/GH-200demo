# Seguridad y optimización

## Modelo de tokens

### `GITHUB_TOKEN`

- Se genera para cada job.
- Expira al finalizar la ejecución.
- Sus permisos se restringen con el bloque `permissions`.
- Es la opción predeterminada para checkout, issues y GitHub Packages.

### PAT

- Se crea fuera del workflow.
- Puede iniciar eventos o administrar recursos que `GITHUB_TOKEN` no puede.
- Debe tener alcance mínimo, repositorio limitado y expiración corta.
- En este repositorio se almacena como `DEMO_PAT`.

### OIDC

- Emite un token temporal para establecer confianza con un proveedor o
  servicio compatible.
- Evita guardar credenciales de nube de larga duración.
- Requiere `id-token: write`.
- `13-build-attestation.yml` lo usa para emitir procedencia del build.

## Permisos mínimos

Declare permisos explícitos:

```yaml
permissions:
  contents: read
```

Agregue `issues: write`, `packages: write`, `pages: write`,
`attestations: write` o `id-token: write` solo en workflows que los necesiten.

## Evitar inyección de scripts

No inserte directamente datos no confiables dentro de un script:

```yaml
# Evitar
run: echo "${{ github.event.issue.title }}"
```

Páselos mediante variables de entorno y use comillas:

```yaml
env:
  ISSUE_TITLE: ${{ github.event.issue.title }}
run: printf '%s\n' "${ISSUE_TITLE}"
```

Los workflows de este repositorio usan este patrón para inputs y contextos.

## Fijación de acciones

Durante una clase es práctico usar `@v4` o `@v7`. En producción:

1. Revise `action.yml` y el código.
2. Prefiera acciones oficiales o verificadas.
3. Fije acciones críticas a un SHA completo.
4. Use Dependabot para recibir propuestas de actualización.
5. Pruebe la actualización antes de mover el SHA.

## Secrets y environments

- Use secrets de repositorio para alcance local.
- Use secrets de environment para separar staging y producción.
- Use secrets de organización solo con políticas de acceso explícitas.
- Configure reviewers y tiempos de espera cuando el plan lo permita.
- Nunca incluya secretos en Pages, artifacts, logs o summaries.

## Runners autohospedados

- Use máquinas aisladas y desechables.
- No ejecute pull requests no confiables en runners con acceso interno.
- Mantenga sistema operativo, runner y herramientas actualizados.
- Use grupos y etiquetas para limitar qué repositorios envían trabajo.
- Retire el runner después de la clase.

## Caché y artefactos

- La caché acelera dependencias; no debe almacenar secretos.
- Los artefactos transportan resultados de una ejecución.
- Use retención corta para demos.
- Elimine cachés y artefactos obsoletos para controlar almacenamiento.

## Procedencia

Una atestación relaciona un artefacto con el workflow, repositorio y commit que
lo generaron. No reemplaza las pruebas, pero permite verificar de dónde provino
el archivo y fortalece la cadena de suministro.

