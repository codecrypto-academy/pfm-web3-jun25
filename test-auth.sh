#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Configuración
API_URL="http://localhost:5551"
CERT_ADMIN="fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem"
CERT_USER="fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/User1@org1.example.com/msp/signcerts/cert.pem"

echo -e "${BLUE}🔐 Script de Prueba de Autenticación - PFM Web 3.0${NC}"
echo ""

# Función para leer certificado
read_certificate() {
    local cert_path=$1
    if [ -f "$cert_path" ]; then
        cat "$cert_path"
    else
        echo -e "${RED}❌ Error: Certificado no encontrado en $cert_path${NC}"
        exit 1
    fi
}

# Función para hacer petición
make_request() {
    local method=$1
    local endpoint=$2
    local cert_path=$3
    local data=$4
    
    local cert=$(read_certificate "$cert_path")
    local headers="-H 'Content-Type: application/json' -H 'x-client-certificate: $cert'"
    
    if [ -n "$data" ]; then
        curl -X "$method" "$API_URL$endpoint" $headers -d "$data" 2>/dev/null
    else
        curl -X "$method" "$API_URL$endpoint" $headers 2>/dev/null
    fi
}

# Función para mostrar resultado
show_result() {
    local test_name=$1
    local result=$2
    
    echo -e "${YELLOW}🧪 Probando: $test_name${NC}"
    echo "$result" | jq '.' 2>/dev/null || echo "$result"
    echo ""
}

echo -e "${CYAN}📋 Iniciando pruebas de autenticación...${NC}"
echo ""

# 1. Verificar certificado de administrador
echo -e "${PURPLE}1️⃣ Verificando certificado de administrador...${NC}"
result=$(make_request "POST" "/supply-chain/auth/verify-cert" "$CERT_ADMIN")
show_result "Verificación de certificado Admin" "$result"

# 2. Probar autenticación de administrador
echo -e "${PURPLE}2️⃣ Probando autenticación de administrador...${NC}"
result=$(make_request "POST" "/supply-chain/auth/test-auth" "$CERT_ADMIN")
show_result "Autenticación Admin" "$result"

# 3. Probar acceso solo para administradores
echo -e "${PURPLE}3️⃣ Probando acceso exclusivo de administrador...${NC}"
result=$(make_request "GET" "/supply-chain/auth/admin-only" "$CERT_ADMIN")
show_result "Acceso exclusivo Admin" "$result"

# 4. Verificar certificado de usuario regular
echo -e "${PURPLE}4️⃣ Verificando certificado de usuario regular...${NC}"
result=$(make_request "POST" "/supply-chain/auth/verify-cert" "$CERT_USER")
show_result "Verificación de certificado User" "$result"

# 5. Probar autenticación de usuario regular
echo -e "${PURPLE}5️⃣ Probando autenticación de usuario regular...${NC}"
result=$(make_request "POST" "/supply-chain/auth/test-auth" "$CERT_USER")
show_result "Autenticación User" "$result"

# 6. Probar acceso de productor con usuario regular
echo -e "${PURPLE}6️⃣ Probando acceso de productor con usuario regular...${NC}"
result=$(make_request "GET" "/supply-chain/auth/producer-only" "$CERT_USER")
show_result "Acceso de productor con User" "$result"

# 7. Probar acceso de administrador con usuario regular (debe fallar)
echo -e "${PURPLE}7️⃣ Probando acceso de administrador con usuario regular (debe fallar)...${NC}"
result=$(make_request "GET" "/supply-chain/auth/admin-only" "$CERT_USER")
show_result "Acceso de admin con User (esperado: error)" "$result"

# 8. Probar sin certificado (debe fallar)
echo -e "${PURPLE}8️⃣ Probando sin certificado (debe fallar)...${NC}"
result=$(curl -X POST "$API_URL/supply-chain/auth/test-auth" -H "Content-Type: application/json" 2>/dev/null)
show_result "Sin certificado (esperado: error)" "$result"

# 9. Obtener roles disponibles
echo -e "${PURPLE}9️⃣ Obteniendo roles disponibles...${NC}"
result=$(curl -X GET "$API_URL/supply-chain/auth/roles" 2>/dev/null)
show_result "Roles disponibles" "$result"

echo -e "${GREEN}✅ Pruebas completadas${NC}"
echo ""
echo -e "${BLUE}📊 Resumen de la implementación de seguridad:${NC}"
echo -e "${CYAN}   🔐 Autenticación por certificados X.509${NC}"
echo -e "${CYAN}   👥 Control de acceso basado en roles${NC}"
echo -e "${CYAN}   🛡️ Validación contra CA de Hyperledger Fabric${NC}"
echo -e "${CYAN}   📝 Logs detallados de autenticación${NC}"
echo ""
echo -e "${YELLOW}💡 Para más información, consulta: SECURITY_GUIDE.md${NC}" 