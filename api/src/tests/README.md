# 🧪 Sistema de Tests - Supply Chain API

Este directorio contiene el sistema completo de tests para la API de Supply Chain, implementado con **Jest** y **Supertest** para TypeScript.

## 📋 Estructura del Sistema de Tests

```
tests/
├── README.md                 # Este archivo
├── setup.ts                  # Configuración global de tests
├── types.ts                  # Tipos TypeScript para tests
├── utils.ts                  # Utilidades y datos de prueba
├── basic.test.ts             # Tests básicos de verificación
├── supply-chain.test.ts      # Tests completos del sistema
├── initialization.test.ts     # Tests de inicialización (futuro)
└── admin.test.ts            # Tests específicos de administradores (futuro)
```

## 🚀 Configuración

### Dependencias Instaladas

- **Jest**: Framework de testing
- **Supertest**: Testing de APIs HTTP
- **ts-jest**: Soporte para TypeScript
- **@types/jest**: Tipos para Jest
- **@types/supertest**: Tipos para Supertest

### Archivos de Configuración

- `jest.config.js`: Configuración principal de Jest
- `tsconfig.test.json`: Configuración TypeScript para tests
- `package.json`: Scripts y dependencias

## 📊 Tests Implementados

### 1. 🧪 Test Básico (`basic.test.ts`)
- Verificación de que Jest funciona correctamente
- Validación de datos de prueba básicos
- Configuración inicial del sistema

### 2. 🚀 Sistema Completo (`supply-chain.test.ts`)
- **Fase 1**: Inicialización del Sistema
- **Fase 2**: Administradores
- **Fase 3**: Productores
- **Fase 4**: Fábricas
- **Fase 5**: Transferencias
- **Fase 6**: Productos
- **Fase 7**: Distribuidores
- **Fase 8**: Minoristas
- **Fase 9**: Verificación Final

## 🎯 Entidades Testeadas

### 👥 Administradores
- ✅ Configuración de datos
- ✅ Operaciones CRUD (Create, Read, Update, Delete)
- ✅ Validación de wallets
- ✅ Verificación de firmas

### 🏭 Productores
- ✅ Configuración de datos
- ✅ Operaciones CRUD
- ✅ Validación de certificaciones
- ✅ Verificación de información de contacto

### 🏢 Fábricas
- ✅ Configuración de datos
- ✅ Operaciones CRUD
- ✅ Validación de información de contacto
- ✅ Verificación de direcciones

### 📦 Transferencias
- ✅ Configuración de datos
- ✅ Operaciones de transferencia
- ✅ Validación de cantidades y unidades
- ✅ Verificación de wallets de origen y destino

### 📦 Productos
- ✅ Configuración de datos
- ✅ Operaciones CRUD
- ✅ Validación de IDs de producto
- ✅ Verificación de información de producto

### 🚚 Distribuidores
- ✅ Configuración de datos
- ✅ Operaciones CRUD
- ✅ Validación de información de contacto
- ✅ Verificación de direcciones

### 🏪 Minoristas
- ✅ Configuración de datos
- ✅ Operaciones CRUD
- ✅ Validación de información de contacto
- ✅ Verificación de direcciones

## 🛠️ Comandos de Ejecución

### Ejecutar Todos los Tests
```bash
npm test
```

### Ejecutar Tests con Script Personalizado
```bash
./run-tests.sh
```

### Ejecutar Tests Específicos
```bash
# Por archivo
npm test -- --testPathPattern="basic.test.ts"

# Por nombre de test
npm test -- --testNamePattern="Verificar configuración"

# Con cobertura
npm run test:coverage
```

### Modos de Ejecución
```bash
# Modo watch (desarrollo)
npm run test:watch

# Modo verbose (detallado)
npm run test:verbose

# Con cobertura de código
npm run test:coverage
```

## 📈 Datos de Prueba

### Wallets de Prueba
```typescript
const testWallets = [
  "0x1Be31A94361a391bBaFB2a4CCd704F57dc04d4bb", // Admin
  "0x4567890123456789012345678901234567890123", // Producer
  "0x6789012345678901234567890123456789012345", // Factory
  "0x7890123456789012345678901234567890123456", // Distributor
  "0x1234567890123456789012345678901234567890"  // Retailer
];
```

### Datos de Firma
```typescript
const commonData = {
  signer: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
  message: "This is a mock signature for API testing",
  signature: "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
};
```

## 🔍 Validaciones Implementadas

### Validación de Wallets
- Formato hexadecimal correcto
- Longitud de 42 caracteres (0x + 40 hex)
- Caracteres válidos (0-9, a-f, A-F)

### Validación de Operaciones CRUD
- CREATE: Verificación de creación exitosa
- READ: Verificación de consulta exitosa
- UPDATE: Verificación de actualización exitosa
- DELETE: Verificación de eliminación exitosa

### Validación de Datos
- Campos requeridos presentes
- Tipos de datos correctos
- Formato de datos válido

## 🎨 Output Visual

El sistema incluye output visual con emojis y colores:

- 🚀 Inicio de tests
- ✅ Tests exitosos
- ❌ Tests fallidos
- 📋 Información de progreso
- 🎯 Verificaciones finales

## 🔧 Configuración Avanzada

### Variables de Entorno
Crear archivo `.env` en el directorio `api/`:
```env
NODE_ENV=test
PORT=5551
```

### Configuración de Jest
El archivo `jest.config.js` incluye:
- Preset para TypeScript
- Timeout de 30 segundos
- Cobertura de código
- Configuración de archivos de test

### Configuración de TypeScript
El archivo `tsconfig.test.json` incluye:
- Configuración específica para tests
- Inclusión de archivos de test
- Tipos para Jest

## 🚨 Manejo de Errores

### Errores de Configuración
- Verificación de dependencias instaladas
- Validación de archivos de configuración
- Comprobación de directorio correcto

### Errores de Tests
- Mensajes descriptivos de errores
- Información detallada de fallos
- Sugerencias de corrección

### Errores de API
- Validación de respuestas HTTP
- Verificación de códigos de estado
- Comprobación de formato JSON

## 📚 Próximos Pasos

### Tests Futuros
- [ ] Tests de inicialización con API real
- [ ] Tests de integración con Hyperledger Fabric
- [ ] Tests de rendimiento
- [ ] Tests de seguridad

### Mejoras Planificadas
- [ ] Mocking de servicios externos
- [ ] Tests de casos edge
- [ ] Tests de carga
- [ ] Tests de regresión

## 🤝 Contribución

Para agregar nuevos tests:

1. Crear archivo `.test.ts` en el directorio `tests/`
2. Seguir la estructura de tests existente
3. Incluir validaciones apropiadas
4. Agregar documentación en este README

## 📞 Soporte

Para problemas con los tests:
1. Verificar que todas las dependencias están instaladas
2. Ejecutar `npm install` si es necesario
3. Verificar la configuración en `jest.config.js`
4. Revisar los logs de error detallados 