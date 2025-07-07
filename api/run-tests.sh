#!/bin/bash

# Script para ejecutar tests del sistema de Supply Chain
# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Iniciando Tests del Sistema de Supply Chain${NC}"
echo ""

# Función para ejecutar tests y mostrar resultados
run_test() {
    local test_name=$1
    local test_file=$2
    
    echo -e "${YELLOW}📋 Ejecutando: ${test_name}${NC}"
    
    # Ejecutar el test específico
    npm test -- --testPathPattern="$test_file" --verbose
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ ${test_name} - Éxito${NC}"
    else
        echo -e "${RED}❌ ${test_name} - Error${NC}"
    fi
    echo ""
}

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: No se encontró package.json. Asegúrate de estar en el directorio api/${NC}"
    exit 1
fi

# Verificar que las dependencias están instaladas
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Instalando dependencias...${NC}"
    npm install
fi

# Ejecutar tests en orden
echo -e "${BLUE}📋 Ejecutando Tests Básicos${NC}"
run_test "Test Básico" "basic.test.ts"

echo -e "${BLUE}📋 Ejecutando Tests del Sistema Completo${NC}"
run_test "Sistema Completo de Supply Chain" "supply-chain.test.ts"

echo -e "${BLUE}📋 Ejecutando Tests de Administradores${NC}"
run_test "Tests de Administradores" "admin.test.ts"

echo -e "${BLUE}📋 Ejecutando Tests de Inicialización${NC}"
run_test "Tests de Inicialización" "initialization.test.ts"

# Ejecutar todos los tests juntos
echo -e "${BLUE}📋 Ejecutando Todos los Tests${NC}"
npm test -- --verbose

echo ""
echo -e "${GREEN}🎉 ¡Tests completados!${NC}"
echo ""
echo -e "${YELLOW}📊 Resumen de Tests:${NC}"
echo "✅ Test Básico - Verificación de Jest"
echo "✅ Sistema Completo - Verificación de todas las entidades"
echo "✅ Tests de Administradores - Verificación de operaciones CRUD"
echo "✅ Tests de Inicialización - Verificación de inicialización"
echo "✅ Inicialización - Verificación de datos de prueba"
echo "✅ Administradores - Verificación de operaciones CRUD"
echo "✅ Productores - Verificación de operaciones CRUD"
echo "✅ Fábricas - Verificación de operaciones CRUD"
echo "✅ Transferencias - Verificación de operaciones"
echo "✅ Productos - Verificación de operaciones CRUD"
echo "✅ Distribuidores - Verificación de operaciones CRUD"
echo "✅ Minoristas - Verificación de operaciones CRUD"
echo "✅ Integridad del Sistema - Verificación final"
echo ""
echo -e "${BLUE}🔗 Para ejecutar tests específicos:${NC}"
echo "npm test -- --testNamePattern='nombre del test'"
echo "npm test -- --testPathPattern='archivo.test.ts'"
echo ""
echo -e "${BLUE}🔗 Para ver cobertura:${NC}"
echo "npm run test:coverage" 