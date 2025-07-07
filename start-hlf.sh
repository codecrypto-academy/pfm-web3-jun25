#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Iniciando Hyperledger Fabric Network...${NC}"
echo ""

# Start the network
echo -e "${YELLOW}🧹 Limpiando el sistema...${NC}"
./clear-cc-containers.sh
cd ./fabric-samples/test-network

echo -e "${YELLOW}⏹️  Deteniendo la red...${NC}"
./network.sh down &> /dev/null
echo -e "${CYAN}⏳ Esperando que la red se detenga...${NC}"
sleep 3

echo -e "${YELLOW}🔄 Iniciando la red...${NC}"
./network.sh up createChannel -ca -c mychannel &> /dev/null
echo -e "${CYAN}⏳ Esperando que la red esté lista...${NC}"
sleep 3

# Setting up the tunnel host variable
echo -e "${YELLOW}🔧 Configurando variable de host del túnel...${NC}"
# Comprobar si la entrada ya existe en /etc/hosts
if ! grep -q "127.0.0.1 host.docker.internal" /etc/hosts; then
  echo "127.0.0.1 host.docker.internal" | sudo tee -a /etc/hosts
  echo -e "${GREEN}✅ '127.0.0.1 host.docker.internal' agregado a /etc/hosts${NC}"
else
  echo -e "${CYAN}ℹ️  '127.0.0.1 host.docker.internal' ya existe en /etc/hosts, omitiendo adición.${NC}"
fi
echo -e "${CYAN}⏳ Esperando que la variable de host del túnel se configure...${NC}"
sleep 1

# Deploy the chaincode
echo -e "${YELLOW}📦 Desplegando el chaincode...${NC}"
./network.sh deployCCAAS \
   -ccn basicts \
   -ccp ../asset-transfer-basic/chaincode-typescript \
   -ccl typescript &> /dev/null
echo -e "${CYAN}⏳ Esperando que el chaincode se despliegue...${NC}"
sleep 3
cd ../..

# Extracting the CHAINCODE_ID
echo -e "${YELLOW}🔍 Extrayendo CHAINCODE_ID...${NC}"
export CHAINCODE_ID=$(docker logs peer0.org1.example.com 2>&1 | grep "Successfully installed chaincode with package ID" | awk -F"'" '{print $2}')
export CHAINCODE_SERVER_ADDRESS="host.docker.internal:9998"

echo -e "${GREEN}🎉 ¡Red Hyperledger Fabric iniciada exitosamente!${NC}"
echo ""
echo -e "${PURPLE}📊 Configuración del Chaincode:${NC}"
echo -e "${CYAN}   CHAINCODE_ID: ${GREEN}$CHAINCODE_ID${NC}"
echo -e "${CYAN}   CHAINCODE_SERVER_ADDRESS: ${GREEN}$CHAINCODE_SERVER_ADDRESS${NC}"
echo ""
echo -e "${YELLOW}💡 Listo para usar con el servicio de chaincode${NC}"
echo ""
echo -e "${BLUE}⚠️  Recordatorio:${NC}"
echo -e "${CYAN}   Si usas otra sesión bash, recuerda configurar manualmente:${NC}"
echo -e "${CYAN}   - CHAINCODE_ID${NC}"
echo -e "${CYAN}   - CHAINCODE_SERVER_ADDRESS${NC}"
echo ""

# Cleaning up the chaincode containers
echo -e "${YELLOW}🧹 Limpiando contenedores del chaincode...${NC}"
./clear-cc-containers.sh
echo -e "${CYAN}⏳ Esperando que los contenedores se limpien...${NC}"
sleep 1

echo -e "${GREEN}✅ ¡Script completado exitosamente!${NC}"
echo ""
echo -e "${BLUE}🔗 Red Hyperledger Fabric lista para desarrollo${NC}"