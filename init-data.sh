#!/bin/bash

# Script para inicializar todas las entidades del sistema de Supply Chain
# Basado en los endpoints de inicialización definidos en api/requests.http

# Configuración
BASE_URL="http://localhost:5551"
SUPPLY_CHAIN_URL="${BASE_URL}/supply-chain"

# Datos comunes para las firmas
SIGNER="0x23997E1562faB0815C9Bb15f06D48fD7079273D0"
MESSAGE="This is a mock signature for API testing"
SIGNATURE="0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Iniciando inicialización de entidades del Supply Chain...${NC}"
echo ""

# Función para hacer requests y mostrar resultados
make_request() {
    local endpoint=$1
    local description=$2
    local data=$3
    
    echo -e "${YELLOW}📋 ${description}...${NC}"
    
    response=$(curl -s -w "\n%{http_code}" -X POST "${SUPPLY_CHAIN_URL}${endpoint}" \
        -H "Content-Type: application/json" \
        -d "${data}")
    
    # Separar response body y status code
    http_code=$(echo "$response" | tail -n1)
    response_body=$(echo "$response" | head -n -1)
    
    if [ "$http_code" -eq 200 ] || [ "$http_code" -eq 201 ]; then
        echo -e "${GREEN}✅ ${description} - Éxito (HTTP ${http_code})${NC}"
        echo "Respuesta: $response_body"
    else
        echo -e "${RED}❌ ${description} - Error (HTTP ${http_code})${NC}"
        echo "Respuesta: $response_body"
    fi
    echo ""
}

# 1. Inicializar Administradores
echo -e "${YELLOW}👥 Inicializando Administradores...${NC}"
admin_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-admin" "Inicialización de Administradores" "$admin_data"

# 2. Inicializar Productores
echo -e "${YELLOW}🏭 Inicializando Productores...${NC}"
producer_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-producer" "Inicialización de Productores" "$producer_data"

# 3. Inicializar Fábricas
echo -e "${YELLOW}🏢 Inicializando Fábricas...${NC}"
factory_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-factory" "Inicialización de Fábricas" "$factory_data"

# 4. Inicializar Transferencias a Fábricas
echo -e "${YELLOW}📦 Inicializando Transferencias a Fábricas...${NC}"
transfer_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-transfer-to-factory" "Inicialización de Transferencias a Fábricas" "$transfer_data"

# 5. Inicializar Productos
echo -e "${YELLOW}📦 Inicializando Productos...${NC}"
product_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-product" "Inicialización de Productos" "$product_data"

# 6. Inicializar Distribuidores
echo -e "${YELLOW}🚚 Inicializando Distribuidores...${NC}"
distributor_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-distributor" "Inicialización de Distribuidores" "$distributor_data"

# 7. Inicializar Transferencias a Distribuidores
echo -e "${YELLOW}📦 Inicializando Transferencias a Distribuidores...${NC}"
transfer_distributor_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-transfer-to-distributor" "Inicialización de Transferencias a Distribuidores" "$transfer_distributor_data"

# 8. Inicializar Minoristas
echo -e "${YELLOW}🏪 Inicializando Minoristas...${NC}"
retailer_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-retailer" "Inicialización de Minoristas" "$retailer_data"

# 9. Inicializar Transferencias a Minoristas
echo -e "${YELLOW}📦 Inicializando Transferencias a Minoristas...${NC}"
transfer_retailer_data='{
  "signer": "'${SIGNER}'",
  "message": "'${MESSAGE}'",
  "signature": "'${SIGNATURE}'"
}'
make_request "/init-transfer-to-retailer" "Inicialización de Transferencias a Minoristas" "$transfer_retailer_data"

echo -e "${GREEN}🎉 ¡Inicialización completada!${NC}"
echo ""
echo -e "${YELLOW}📊 Resumen de inicialización:${NC}"
echo "✅ Administradores inicializados"
echo "✅ Productores inicializados" 
echo "✅ Fábricas inicializadas"
echo "✅ Transferencias a Fábricas inicializadas"
echo "✅ Productos inicializados"
echo "✅ Distribuidores inicializados"
echo "✅ Transferencias a Distribuidores inicializadas"
echo "✅ Minoristas inicializados"
echo "✅ Transferencias a Minoristas inicializadas"
echo ""
echo -e "${YELLOW}🔗 URL Base: ${BASE_URL}${NC}"
echo -e "${YELLOW}🔗 Supply Chain URL: ${SUPPLY_CHAIN_URL}${NC}"
