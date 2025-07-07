# Configuración de Variables de Entorno

Este documento explica cómo configurar las variables de entorno para el chaincode de manera segura.

## Variables de Entorno

### SUPER_MASTER_SIGNER (Requerida)
La dirección Ethereum del super master signer que tiene permisos especiales en el sistema.

**Formato:** Dirección Ethereum válida (0x + 40 caracteres hexadecimales)
**Ejemplo:** `0x23997E1562faB0815C9Bb15f06D48fD7079273D0`

### NODE_ENV (Opcional)
El entorno de ejecución del chaincode.
**Valores posibles:** `development`, `production`, `test`
**Por defecto:** `development`

### CHAINCODE_SERVER_ADDRESS (Opcional)
La dirección del servidor del chaincode.
**Por defecto:** `0.0.0.0:7052`

### CHAINCODE_ID (Opcional)
El ID del chaincode.
**Por defecto:** `pfm_chaincode:1.0`

## Configuración

### 1. Crear archivo .env
Copia el archivo `env.example` a `.env`:
```bash
cp env.example .env
```

### 2. Editar variables
Edita el archivo `.env` con tus valores:
```env
SUPER_MASTER_SIGNER=0xTuDireccionAqui
NODE_ENV=production
```

### 3. Validación
El sistema validará automáticamente:
- Que `SUPER_MASTER_SIGNER` esté definida
- Que sea una dirección Ethereum válida
- Que tenga el formato correcto (0x + 40 caracteres hexadecimales)

## Seguridad

### ✅ Buenas Prácticas
- Nunca commits el archivo `.env` al repositorio
- Usa diferentes valores para desarrollo y producción
- Valida las direcciones Ethereum antes de usarlas
- Usa variables de entorno en lugar de valores hardcodeados

### ❌ Evitar
- No hardcodear direcciones en el código
- No compartir archivos `.env` con información sensible
- No usar la misma dirección en todos los entornos

## Troubleshooting

### Error: "SUPER_MASTER_SIGNER no está definida"
Solución: Asegúrate de que el archivo `.env` existe y contiene la variable `SUPER_MASTER_SIGNER`.

### Error: "SUPER_MASTER_SIGNER debe ser una dirección Ethereum válida"
Solución: Verifica que la dirección tenga el formato correcto: `0x` seguido de 40 caracteres hexadecimales.

### Error: "Cannot find module 'dotenv'"
Solución: Instala las dependencias:
```bash
npm install
``` 