#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}🛑 Deteniendo Hyperledger Fabric Network...${NC}"
echo ""

echo -e "${YELLOW}📁 Navegando al directorio de la red...${NC}"
cd ./fabric-samples/test-network

echo -e "${YELLOW}⏹️  Deteniendo la red Hyperledger Fabric...${NC}"
./network.sh down

echo -e "${CYAN}⏳ Esperando que la red se detenga completamente...${NC}"
sleep 2

echo -e "${YELLOW}📁 Regresando al directorio raíz...${NC}"
cd ../..

echo -e "${GREEN}✅ ¡Red Hyperledger Fabric detenida exitosamente!${NC}"
echo ""
echo -e "${BLUE}🔗 Red lista para reiniciar cuando sea necesario${NC}"