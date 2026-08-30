#!/bin/sh
set -eu

name="${INPUT_NAME:-Mundo}"
greeting="Hola desde un contenedor, ${name}!"

printf '%s\n' "${greeting}"
printf 'greeting=%s\n' "${greeting}" >> "${GITHUB_OUTPUT}"
