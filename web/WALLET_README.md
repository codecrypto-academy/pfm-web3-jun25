# Funcionalidad de Wallet Web3 - MetaMask

Este proyecto incluye una implementación completa de conexión de wallet usando MetaMask y ethers.js.

## Características Implementadas

### 🔗 Conexión de Wallet
- Conexión automática con MetaMask
- Detección de cambios de cuenta y red
- Manejo de errores y estados de carga
- Interfaz responsive con HeroUI

### 📱 Componentes Creados

#### 1. `WalletButton` (`components/wallet-button.tsx`)
- Botón para conectar/desconectar wallet
- Muestra dirección truncada y balance cuando está conectado
- Estados de carga durante la conexión

#### 2. `WalletInfo` (`components/wallet-info.tsx`)
- Tarjeta informativa con detalles del wallet
- Muestra dirección, red y balance
- Botón para desconectar

#### 3. `useWallet` Hook (`hooks/useWallet.ts`)
- Hook personalizado para manejar la lógica del wallet
- Gestión de estado de conexión
- Eventos de MetaMask

#### 4. `WalletProvider` Context (`contexts/wallet-context.tsx`)
- Contexto global para compartir estado del wallet
- Disponible en toda la aplicación

### 🛠️ Archivos Modificados

#### `app/layout.tsx`
- Integrado el `WalletProvider` en el layout principal

#### `app/providers.tsx`
- Añadido `WalletProvider` al árbol de providers

#### `components/navbar.tsx`
- Integrado `WalletButton` en la barra de navegación
- Disponible en desktop y móvil

### 📄 Página de Demo

#### `/wallet-demo`
- Página de demostración completa
- Muestra todas las funcionalidades
- Información técnica y redes soportadas

## Redes Soportadas

- **Ethereum Mainnet** (Chain ID: 1)
- **Sepolia Testnet** (Chain ID: 11155111)
- **Polygon** (Chain ID: 137)
- **Mumbai Testnet** (Chain ID: 80001)

## Uso

### Conectar Wallet
```tsx
import { useWalletContext } from '@/contexts/wallet-context';

const { connect, isConnected, address } = useWalletContext();

// Conectar wallet
await connect();

// Verificar estado
if (isConnected) {
  console.log('Wallet conectado:', address);
}
```

### Componente de Botón
```tsx
import { WalletButton } from '@/components/wallet-button';

// En tu componente
<WalletButton />
```

### Información del Wallet
```tsx
import { WalletInfo } from '@/components/wallet-info';

// En tu componente
<WalletInfo />
```

## Dependencias Instaladas

- `ethers@^6.0.0` - Para interactuar con Ethereum
- `@heroui/card` - Componentes de tarjeta
- `@heroui/chip` - Componentes de chip

## Estructura de Archivos

```
web/
├── types/
│   └── wallet.ts              # Tipos TypeScript
├── hooks/
│   └── useWallet.ts           # Hook personalizado
├── contexts/
│   └── wallet-context.tsx     # Contexto global
├── components/
│   ├── wallet-button.tsx      # Botón de conexión
│   └── wallet-info.tsx        # Información del wallet
└── app/
    ├── wallet-demo/
    │   └── page.tsx           # Página de demo
    ├── layout.tsx             # Layout principal
    └── providers.tsx          # Providers
```

## Funcionalidades Avanzadas

### Cambio de Red
```tsx
const { switchNetwork } = useWalletContext();

// Cambiar a Sepolia Testnet
await switchNetwork(11155111);
```

### Eventos de MetaMask
El hook maneja automáticamente:
- Cambios de cuenta (`accountsChanged`)
- Cambios de red (`chainChanged`)
- Reconexión automática

### Manejo de Errores
- Usuario cancela conexión
- MetaMask no instalado
- Errores de red
- Errores de transacción

## Próximos Pasos

1. **Smart Contracts**: Integrar contratos inteligentes
2. **Transacciones**: Implementar envío de ETH/tokens
3. **Múltiples Wallets**: Soporte para WalletConnect, etc.
4. **Persistencia**: Guardar estado en localStorage
5. **Notificaciones**: Toast notifications para eventos

## Notas Técnicas

- Compatible con Next.js 15 y App Router
- TypeScript completo con tipos estrictos
- SSR/SSG compatible
- Responsive design con Tailwind CSS
- Integración nativa con HeroUI 