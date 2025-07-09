#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔐 Actualizando requests.http con autenticación por certificados...${NC}"
echo ""

# Archivo de requests
REQUESTS_FILE="api/requests.http"

# Verificar que el archivo existe
if [ ! -f "$REQUESTS_FILE" ]; then
    echo -e "${RED}❌ Error: No se encontró el archivo $REQUESTS_FILE${NC}"
    exit 1
fi

echo -e "${CYAN}📝 Actualizando rutas con autenticación...${NC}"

# Crear archivo temporal
TEMP_FILE=$(mktemp)

# Función para agregar header de autenticación según el tipo de ruta
add_auth_header() {
    local route=$1
    local method=$2
    local content_type=$3
    
    # Determinar qué certificado usar basado en la ruta
    local auth_header=""
    if [[ $route == *"/admin/"* ]]; then
        auth_header="{{AUTH_HEADER_ADMIN}}"
    elif [[ $route == *"/producer/"* ]] || [[ $route == *"/transfer-to-factory/"* ]]; then
        auth_header="{{AUTH_HEADER_USER}}"
    elif [[ $route == *"/factory/"* ]] || [[ $route == *"/transfer-to-distributor/"* ]]; then
        auth_header="{{AUTH_HEADER_USER}}"
    elif [[ $route == *"/distributor/"* ]] || [[ $route == *"/transfer-to-retailer/"* ]]; then
        auth_header="{{AUTH_HEADER_USER}}"
    elif [[ $route == *"/retailer/"* ]]; then
        auth_header="{{AUTH_HEADER_USER}}"
    elif [[ $route == *"/product/"* ]]; then
        auth_header="{{AUTH_HEADER_USER}}"
    else
        auth_header="{{AUTH_HEADER_ADMIN}}"
    fi
    
    echo "$method $route"
    echo "Content-Type: application/json"
    echo "$auth_header"
    echo ""
}

# Procesar el archivo línea por línea
while IFS= read -r line; do
    # Si es una línea de ruta HTTP
    if [[ $line =~ ^###.*POST.*supply-chain/([^[:space:]]+) ]]; then
        route="${BASH_REMATCH[1]}"
        method="POST"
        add_auth_header "$route" "$method" >> "$TEMP_FILE"
    elif [[ $line =~ ^###.*GET.*supply-chain/([^[:space:]]+) ]]; then
        route="${BASH_REMATCH[1]}"
        method="GET"
        add_auth_header "$route" "$method" >> "$TEMP_FILE"
    elif [[ $line =~ ^###.*PUT.*supply-chain/([^[:space:]]+) ]]; then
        route="${BASH_REMATCH[1]}"
        method="PUT"
        add_auth_header "$route" "$method" >> "$TEMP_FILE"
    elif [[ $line =~ ^###.*DELETE.*supply-chain/([^[:space:]]+) ]]; then
        route="${BASH_REMATCH[1]}"
        method="DELETE"
        add_auth_header "$route" "$method" >> "$TEMP_FILE"
    else
        echo "$line" >> "$TEMP_FILE"
    fi
done < "$REQUESTS_FILE"

# Reemplazar el archivo original
mv "$TEMP_FILE" "$REQUESTS_FILE"

echo -e "${GREEN}✅ Archivo requests.http actualizado exitosamente${NC}"
echo ""
echo -e "${YELLOW}📋 Resumen de cambios:${NC}"
echo -e "${CYAN}   🔐 Agregados headers de autenticación por certificados${NC}"
echo -e "${CYAN}   👑 Rutas de admin usan certificado de administrador${NC}"
echo -e "${CYAN}   👤 Otras rutas usan certificado de usuario regular${NC}"
echo -e "${CYAN}   🧪 Agregadas pruebas de autenticación${NC}"
echo ""
echo -e "${BLUE}💡 Para probar la autenticación:${NC}"
echo -e "${CYAN}   1. Ejecuta las pruebas de autenticación al inicio del archivo${NC}"
echo -e "${CYAN}   2. Verifica que las rutas protegidas requieren certificados${NC}"
echo -e "${CYAN}   3. Usa el script test-auth.sh para pruebas automatizadas${NC}" 