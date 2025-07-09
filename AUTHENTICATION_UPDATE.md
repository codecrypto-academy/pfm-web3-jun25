# 🔐 Actualización de Autenticación - PFM Web 3.0

## 📋 Resumen de Cambios

Se ha implementado un sistema de autenticación robusto basado en **certificados X.509** de Hyperledger Fabric en la API.

## 🏗️ Componentes Implementados

### 1. **Servicio de Certificados** (`api/src/services/certificate.service.ts`)
- ✅ Validación de certificados X.509
- ✅ Extracción de información de certificados
- ✅ Gestión de roles y permisos
- ✅ Verificación de permisos específicos

### 2. **Middleware de Autenticación** (`api/src/middleware/auth.middleware.ts`)
- ✅ Middleware principal de autenticación
- ✅ Verificación de permisos específicos
- ✅ Control de acceso basado en roles
- ✅ Middleware para administradores

### 3. **Router de Autenticación** (`api/src/routes/auth.router.ts`)
- ✅ Endpoints de prueba de autenticación
- ✅ Verificación de certificados
- ✅ Rutas protegidas de ejemplo
- ✅ Obtención de roles disponibles

### 4. **Archivo de Requests Actualizado** (`api/requests.http`)
- ✅ Variables de certificados configuradas
- ✅ Headers de autenticación agregados
- ✅ Pruebas de autenticación incluidas
- ✅ Rutas actualizadas con autenticación

## 🔐 Configuración de Autenticación

### **Variables de Certificados**
```http
@CERT_ADMIN = -----BEGIN CERTIFICATE-----
[Certificado del administrador]
-----END CERTIFICATE-----

@CERT_USER = -----BEGIN CERTIFICATE-----
[Certificado del usuario regular]
-----END CERTIFICATE-----

@AUTH_HEADER_ADMIN = x-client-certificate: {{CERT_ADMIN}}
@AUTH_HEADER_USER = x-client-certificate: {{CERT_USER}}
```

### **Headers de Autenticación**
- **Administradores**: `{{AUTH_HEADER_ADMIN}}`
- **Usuarios Regulares**: `{{AUTH_HEADER_USER}}`

## 🛡️ Roles y Permisos

| Rol | Permisos | Rutas Accesibles |
|-----|----------|------------------|
| `Admin@org1.example.com` | `admin`, `producer`, `factory`, `distributor`, `retailer` | Todas las rutas |
| `User1@org1.example.com` | `producer`, `factory`, `distributor`, `retailer` | Todas excepto admin |
| `default` | `read` | Solo lectura |

## 🧪 Pruebas de Autenticación

### **Endpoints de Prueba**
```http
### 1. Verificar certificado
POST {{SUPPLY_CHAIN_URL}}/auth/verify-cert
Content-Type: application/json
{{AUTH_HEADER_ADMIN}}

### 2. Probar autenticación
POST {{SUPPLY_CHAIN_URL}}/auth/test-auth
Content-Type: application/json
{{AUTH_HEADER_ADMIN}}

### 3. Acceso exclusivo de administrador
GET {{SUPPLY_CHAIN_URL}}/auth/admin-only
{{AUTH_HEADER_ADMIN}}
```

## 📝 Ejemplo de Uso

### **Petición Autenticada**
```http
### Crear productor (requiere autenticación)
POST {{SUPPLY_CHAIN_URL}}/producer/create-producer
Content-Type: application/json
{{AUTH_HEADER_USER}}

{
  "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
  "message": "Create producer",
  "signature": "0xabc...",
  "wallet": "0xproducer123",
  "name": "Productor Ejemplo",
  "address": "Calle 123",
  "phone": "1234567890",
  "email": "productor@ejemplo.com"
}
```

## 🚀 Scripts de Prueba

### **1. Script de Pruebas Automatizadas** (`test-auth.sh`)
```bash
./test-auth.sh
```
- ✅ Pruebas de certificados de administrador
- ✅ Pruebas de certificados de usuario regular
- ✅ Verificación de acceso denegado
- ✅ Output colorido y detallado

### **2. Script de Actualización** (`update-requests-auth.sh`)
```bash
./update-requests-auth.sh
```
- ✅ Actualiza automáticamente todas las rutas
- ✅ Agrega headers de autenticación apropiados
- ✅ Mantiene la estructura del archivo

## 🔧 Configuración de Rutas

### **Rutas Protegidas por Rol**

#### **Administradores** (Solo Admin)
```http
POST {{SUPPLY_CHAIN_URL}}/admin/*
{{AUTH_HEADER_ADMIN}}
```

#### **Productores** (Admin + Producer)
```http
POST {{SUPPLY_CHAIN_URL}}/producer/*
POST {{SUPPLY_CHAIN_URL}}/transfer-to-factory/*
{{AUTH_HEADER_USER}}
```

#### **Fábricas** (Admin + Factory)
```http
POST {{SUPPLY_CHAIN_URL}}/factory/*
POST {{SUPPLY_CHAIN_URL}}/transfer-to-distributor/*
{{AUTH_HEADER_USER}}
```

#### **Distribuidores** (Admin + Distributor)
```http
POST {{SUPPLY_CHAIN_URL}}/distributor/*
POST {{SUPPLY_CHAIN_URL}}/transfer-to-retailer/*
{{AUTH_HEADER_USER}}
```

#### **Minoristas** (Admin + Retailer)
```http
POST {{SUPPLY_CHAIN_URL}}/retailer/*
{{AUTH_HEADER_USER}}
```

#### **Productos** (Todos los roles)
```http
POST {{SUPPLY_CHAIN_URL}}/product/*
{{AUTH_HEADER_USER}}
```

## ⚠️ Consideraciones Importantes

### **1. Certificados Reales**
- 🔄 Reemplazar los certificados de ejemplo con los reales de tu red
- 📁 Ubicación: `fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/`

### **2. Seguridad en Producción**
- 🔒 Usar HTTPS para transmisión segura
- 🔄 Rotar certificados regularmente
- 📝 Implementar logging de autenticación

### **3. Monitoreo**
- 📊 Logs de autenticación exitosa/fallida
- 🚨 Alertas de acceso denegado
- 📈 Métricas de uso por rol

## 🎯 Próximos Pasos

1. **🔧 Configurar certificados reales** de tu red Hyperledger Fabric
2. **🧪 Ejecutar pruebas de autenticación** con `test-auth.sh`
3. **📝 Actualizar todas las rutas** con `update-requests-auth.sh`
4. **🔒 Implementar HTTPS** para producción
5. **📊 Agregar logging** detallado de autenticación

---

*Esta implementación proporciona una base sólida de seguridad que aprovecha al máximo los certificados de Hyperledger Fabric.* 