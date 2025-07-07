#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}🧹 Limpiando contenedores de Chaincode...${NC}"
echo ""

echo -e "${YELLOW}🔍 Buscando contenedores 'peer0orgX_basicts_ccaas'...${NC}"

# Obtener los IDs de los contenedores que coinciden con el patrón
# y que están en cualquier estado (ejecutándose o detenidos)
CONTAINER_IDS=$(docker ps -a --format "{{.ID}}\t{{.Names}}" | grep -E "peer0org[0-9]+_basicts_ccaas" | awk '{print $1}')

# Verificar si se encontraron contenedores
if [ -z "$CONTAINER_IDS" ]; then
  echo -e "${CYAN}ℹ️  No se encontraron contenedores que coincidan con el patrón.${NC}"
else
  echo -e "${YELLOW}📋 Contenedores encontrados:${NC}"
  echo "  $CONTAINER_IDS" | while read -r ID; do
    CONTAINER_NAME=$(docker ps -a --filter id="$ID" --format "{{.Names}}")
    echo -e "${CYAN}   - Nombre: ${GREEN}$CONTAINER_NAME${CYAN} (ID: ${GREEN}$ID${CYAN})${NC}"
  done
  echo ""

  echo -e "${YELLOW}🛑 Deteniendo y eliminando contenedores...${NC}"
  # Detener los contenedores si están corriendo y luego eliminarlos forzadamente.
  # El `|| true` evita que el script falle si 'docker stop' o 'docker rm' no encuentran contenedores.
  # La opción -f para rm fuerza la eliminación incluso si están corriendo.
  echo "  $CONTAINER_IDS" | xargs -r docker stop || true
  echo -e "${CYAN}⏳ Contenedores detenidos...${NC}"
  echo "  $CONTAINER_IDS" | xargs -r docker rm -f || true
  echo -e "${GREEN}✅ Contenedores eliminados exitosamente.${NC}"
fi

echo ""
echo -e "${GREEN}🎉 ¡Proceso de limpieza completado!${NC}"
echo -e "${BLUE}🔗 Sistema listo para nuevos despliegues${NC}"