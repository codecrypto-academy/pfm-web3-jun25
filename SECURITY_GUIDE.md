# 🔐 Guía de Seguridad - API PFM Web 3.0

## 📋 Resumen

Esta API implementa un sistema de seguridad robusto basado en **certificados X.509** de Hyperledger Fabric. Solo los usuarios con certificados válidos emitidos por la CA (Certificate Authority) de tu red pueden acceder a los endpoints protegidos.

## 🏗️ Arquitectura de Seguridad

### 1. **Autenticación por Certificados X.509**
- ✅ Validación de certificados contra la CA de la organización
- ✅ Extracción automática de roles y permisos
- ✅ Control de acceso basado en roles (RBAC)

### 2. **Roles y Permisos**

| Rol | Permisos | Endpoints Accesibles |
|-----|----------|---------------------|
| `Admin@org1.example.com` | `admin`, `producer`, `factory`, `distributor`, `retailer` | Todos los endpoints |
| `User1@org1.example.com` | `producer`, `factory`, `distributor`, `retailer` | Todos excepto admin |
| `default` | `read` | Solo lectura |

### 3. **Jerarquía de Permisos**

```
👑 Admin (máximo acceso)
├── 🏭 Producer (gestión de productos)
├── 🏭 Factory (procesamiento)
├── 🚚 Distributor (distribución)
└── 🏪 Retailer (venta al público)
```

## 🚀 Cómo Usar la Autenticación

### 1. **Obtener Certificado del Usuario**

Los certificados se encuentran en tu red Hyperledger Fabric:

> **⚠️ Importante**: Al usar certificados en headers HTTP, es necesario remover los saltos de línea usando `tr -d '\n'` para que funcionen correctamente.

```bash
# Certificado del administrador
cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem

# Certificado del usuario regular
cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/User1@org1.example.com/msp/signcerts/cert.pem
```

### 2. **Hacer Peticiones Autenticadas**

```bash
# Ejemplo con curl
curl -v -X POST http://localhost:5551/supply-chain/producer/create-producer \
  -H "Content-Type: application/json" \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem | tr -d '\n')" \
  -d '{
    "signer": "0x123...",
    "message": "Create producer",
    "signature": "0xabc...",
    "wallet": "0xproducer123",
    "name": "Productor Ejemplo",
    "address": "Calle 123",
    "phone": "123456789",
    "email": "productor@ejemplo.com"
  }'
```

### 3. **Ejemplo con JavaScript/Node.js**

```javascript
const fs = require('fs');
const axios = require('axios');

// Leer certificado
const certPath = 'fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem';
const certificate = fs.readFileSync(certPath, 'utf8');

// Hacer petición autenticada
const response = await axios.post('http://localhost:5551/supply-chain/producer/create-producer', {
  signer: '0x123...',
  message: 'Create producer',
  signature: '0xabc...',
  wallet: '0xproducer123',
  name: 'Productor Ejemplo',
  address: 'Calle 123',
  phone: '123456789',
  email: 'productor@ejemplo.com'
}, {
  headers: {
    'Content-Type': 'application/json',
    'x-client-certificate': certificate
  }
});

console.log(response.data);
```

## 🔍 Endpoints de Prueba

### 1. **Verificar Certificado**
```bash
curl -v -X POST http://localhost:5551/supply-chain/auth/verify-cert \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem | tr -d '\n')"
```

### 2. **Probar Autenticación**
```bash
curl -v -X POST http://localhost:5551/supply-chain/auth/test-auth \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem | tr -d '\n')"
```

### 3. **Acceso Solo para Administradores**
```bash
curl -v -X GET http://localhost:5551/supply-chain/auth/admin-only \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem | tr -d '\n')"
```

## 🛡️ Endpoints Protegidos

### **Administración** (Solo Admin)
- `POST /supply-chain/admin/*` - Gestión de administradores

### **Productores** (Admin + Producer)
- `POST /supply-chain/producer/*` - Gestión de productores
- `POST /supply-chain/transfer-to-factory/*` - Transferencias a fábrica

### **Fábricas** (Admin + Factory)
- `POST /supply-chain/factory/*` - Gestión de fábricas
- `POST /supply-chain/transfer-to-distributor/*` - Transferencias a distribuidor

### **Distribuidores** (Admin + Distributor)
- `POST /supply-chain/distributor/*` - Gestión de distribuidores
- `POST /supply-chain/transfer-to-retailer/*` - Transferencias a minorista

### **Minoristas** (Admin + Retailer)
- `POST /supply-chain/retailer/*` - Gestión de minoristas

### **Productos** (Todos los roles)
- `POST /supply-chain/product/*` - Gestión de productos

## ⚠️ Consideraciones de Seguridad

### 1. **Transmisión Segura**
- ✅ Usar HTTPS en producción
- ✅ Validar certificados en cada petición
- ✅ No almacenar certificados en logs

### 2. **Gestión de Certificados**
- ✅ Rotar certificados regularmente
- ✅ Revocar certificados comprometidos
- ✅ Mantener backups seguros de la CA

### 3. **Monitoreo**
- ✅ Logs de autenticación
- ✅ Alertas de acceso denegado
- ✅ Auditoría de permisos

## 🔧 Configuración Avanzada

### 1. **Agregar Nuevos Roles**

Editar `api/src/services/certificate.service.ts`:

```typescript
const ROLE_PERMISSIONS: { [key: string]: string[] } = {
  'Admin@org1.example.com': ['admin', 'producer', 'factory', 'distributor', 'retailer'],
  'User1@org1.example.com': ['producer', 'factory', 'distributor', 'retailer'],
  'NewUser@org1.example.com': ['producer', 'factory'], // Nuevo rol
  'default': ['read']
};
```

### 2. **Personalizar Permisos**

```typescript
// En el middleware
app.use('/supply-chain/custom', 
  authMiddleware.authenticate, 
  authMiddleware.requirePermission('custom-permission'), 
  customRouter
);
```

## 🚨 Respuestas de Error

### **401 Unauthorized**
```json
{
  "success": false,
  "message": "🔒 Certificado requerido",
  "error": "Header x-client-certificate no proporcionado"
}
```

### **403 Forbidden**
```json
{
  "success": false,
  "message": "🚫 Acceso denegado",
  "error": "Se requiere permiso: admin",
  "userPermissions": ["producer", "factory"]
}
```

## 📊 Ventajas de esta Implementación

1. **🔐 Seguridad Robusta**: Certificados X.509 de Hyperledger Fabric
2. **👥 Control de Acceso Granular**: Roles y permisos específicos
3. **🔗 Integración Nativa**: Aprovecha la infraestructura existente
4. **📈 Escalabilidad**: Fácil agregar nuevos roles y permisos
5. **🔍 Auditoría**: Trazabilidad completa de accesos

## 🎯 Próximos Pasos

1. **Implementar HTTPS** para transmisión segura
2. **Agregar rate limiting** para prevenir ataques
3. **Implementar logging** detallado de autenticación
4. **Crear dashboard** de monitoreo de seguridad
5. **Automatizar rotación** de certificados

---

*Esta implementación proporciona una base sólida de seguridad que aprovecha al máximo la infraestructura de certificados de Hyperledger Fabric.* 