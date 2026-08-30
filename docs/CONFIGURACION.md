# Configuración del repositorio de demostración

## 1. GitHub Pages

1. Abra **Settings > Pages**.
2. En **Build and deployment**, seleccione **GitHub Actions**.
3. Ejecute `04 - CD a GitHub Pages`.
4. Revise la URL publicada en el environment `github-pages`.

## 2. Variables

Abra **Settings > Secrets and variables > Actions > Variables**.

| Variable | Valor recomendado | Uso |
| --- | --- | --- |
| `APP_ENV` | `classroom` | Se incorpora a los metadatos del build |
| `ENABLE_SCHEDULE` | `false` | Evita que el job CRON haga trabajo hasta la demo |
| `ENABLE_SELF_HOSTED` | `false` | Evita que un job quede esperando un runner inexistente |

## 3. Secretos

Abra **Settings > Secrets and variables > Actions > Secrets**.

### `DEMO_SECRET`

Secreto opcional y no sensible para demostrar acceso seguro. El workflow solo
comprueba si existe y nunca imprime su valor.

### `DEMO_PAT`

Use un fine-grained personal access token de corta duración:

1. Limite el token exclusivamente al repositorio de la clase.
2. Configure **Actions: Read and write**.
3. Configure **Contents: Read and write** para `repository_dispatch`.
4. Use una expiración corta.
5. Guárdelo como secreto `DEMO_PAT`.
6. Elimine o revoque el token después de la clase.

Use `GITHUB_TOKEN` cuando sea suficiente. El PAT solo se usa para demostrar
eventos y operaciones administrativas que requieren permisos adicionales.

## 4. Environments

### `demo-staging`

1. Abra **Settings > Environments**.
2. Cree `demo-staging`.
3. Agregue un reviewer requerido si el plan y la licencia lo permiten.
4. Opcionalmente agregue una variable o un secreto de environment.

El job `release-gate` se detiene hasta completar las reglas de protección.

### `github-pages`

GitHub puede crearlo automáticamente al configurar Pages. El workflow usa la
URL de despliegue como salida del environment.

## 5. Etiquetas

Cree la etiqueta `demo-deploy`. Al agregarla a un pull request, el workflow de
CD ejecuta build y artefactos, pero evita desplegar desde el pull request.

El workflow de GitHub Script crea automáticamente `gh-200-demo` cuando sea
necesario.

## 6. GitHub Packages

1. Confirme que Actions tiene permiso de escritura para packages.
2. Ejecute `05A - Publicar paquete npm` con una versión nueva.
3. Para GHCR, ejecute `05B - Publicar imagen en GHCR`.
4. Revise la visibilidad y los permisos del paquete después de publicarlo.

Una versión ya publicada no puede publicarse de nuevo. Use SemVer y aumente
la versión en cada demostración.

## 7. Runner autohospedado

1. Abra **Settings > Actions > Runners**.
2. Seleccione **New self-hosted runner**.
3. Use una máquina aislada y desechable para la demostración.
4. Ejecute los comandos generados por GitHub en esa máquina.
5. Agregue la etiqueta personalizada `gh200`.
6. Configure `ENABLE_SELF_HOSTED=true`.
7. Ejecute `11 - Ejecutor autohospedado`.
8. Al terminar, cambie la variable a `false` y retire el runner.

No use un runner con acceso a sistemas sensibles para ejecutar código de pull
requests no confiables, especialmente en repositorios públicos.

## 8. CRON

El workflow `09-events-contexts.yml` usa:

```yaml
schedule:
  - cron: "0 13 * * 1"
```

GitHub evalúa CRON en UTC. El evento se genera semanalmente, pero el job solo
trabaja cuando `ENABLE_SCHEDULE=true`.

## 9. Habilitar y deshabilitar workflows

Desde la interfaz:

1. Abra **Actions**.
2. Seleccione un workflow.
3. Abra el menú de opciones.
4. Seleccione **Disable workflow** o **Enable workflow**.

Con GitHub CLI:

```bash
gh workflow disable 09-events-contexts.yml
gh workflow enable 09-events-contexts.yml
```

El workflow `12-admin-workflows-cache.yml` muestra la misma operación mediante
la API y `DEMO_PAT`.

## 10. Administración de caché

Desde GitHub CLI:

```bash
gh cache list
gh cache delete --all
```

Durante la clase, prefiera `list-caches` y
`delete-demo-caches`. La segunda opción elimina únicamente claves que comienzan
con el prefijo especificado.

