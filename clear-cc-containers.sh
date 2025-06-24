#!/bin/bash

echo "  Buscando y eliminando contenedores 'peer0orgX_basicts_ccaas'..."

# Obtener los IDs de los contenedores que coinciden con el patrón
# y que están en cualquier estado (ejecutándose o detenidos)
CONTAINER_IDS=$(docker ps -a --format "{{.ID}}\t{{.Names}}" | grep -E "peer0org[0-9]+_basicts_ccaas" | awk '{print $1}')

# Verificar si se encontraron contenedores
if [ -z "$CONTAINER_IDS" ]; then
  echo "  No se encontraron contenedores que coincidan con el patrón."
else
  echo "  Contenedores encontrados:"
  echo "  $CONTAINER_IDS" | while read -r ID; do
    CONTAINER_NAME=$(docker ps -a --filter id="$ID" --format "{{.Names}}")
    echo "    - Nombre: $CONTAINER_NAME (ID: $ID)"
  done
  echo "  "

  # read -p "¿Estás seguro de que quieres eliminar estos contenedores? (s/N): " -n 1 -r
  # echo # Mueve el cursor a la siguiente línea

  # if [[ $REPLY =~ ^[Ss]$ ]]; then
    echo "  Deteniendo y eliminando contenedores..."
    # Detener los contenedores si están corriendo y luego eliminarlos forzadamente.
    # El `|| true` evita que el script falle si 'docker stop' o 'docker rm' no encuentran contenedores.
    # La opción -f para rm fuerza la eliminación incluso si están corriendo.
    echo "  $CONTAINER_IDS" | xargs -r docker stop || true
    echo "  $CONTAINER_IDS" | xargs -r docker rm -f || true
    echo "  Contenedores eliminados."
    # else
    #   echo "Operación cancelada."
    # fi
fi

echo "  Proceso completado."