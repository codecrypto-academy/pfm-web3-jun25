"use client";

import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { WalletInfo } from "@/components/wallet-info";
import { useWalletContext } from "@/contexts/wallet-context";

export default function WalletDemoPage() {
  const { isConnected, connect } = useWalletContext();

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Demo de Wallet Web3</h1>
        <p className="text-lg text-default-600 mb-8">
          Esta página siempre es accesible para probar la funcionalidad del wallet
        </p>
      </div>

      {!isConnected ? (
        <Card className="w-full max-w-md">
          <CardHeader>
            <h2 className="text-xl font-semibold">Conectar Wallet</h2>
          </CardHeader>
          <CardBody>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-default-600">
                Para continuar, necesitas conectar tu wallet de MetaMask.
              </p>
              <Button
                color="primary"
                size="lg"
                onPress={connect}
                className="w-full"
              >
                Conectar MetaMask
              </Button>
            </div>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col items-center gap-6">
          <WalletInfo />
          
          <Card className="w-full max-w-md">
            <CardHeader>
              <h2 className="text-xl font-semibold">Funcionalidades Disponibles</h2>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-3">
                <p className="text-sm text-default-600">
                  Tu wallet está conectado. Ahora puedes:
                </p>
                <ul className="text-sm text-default-600 list-disc list-inside space-y-1">
                  <li>Ver tu dirección y balance</li>
                  <li>Cambiar de red blockchain</li>
                  <li>Realizar transacciones</li>
                  <li>Interactuar con smart contracts</li>
                </ul>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      <Card className="w-full max-w-2xl">
        <CardHeader>
          <h2 className="text-xl font-semibold">Información Técnica</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Características implementadas:</h3>
              <ul className="text-sm text-default-600 list-disc list-inside space-y-1">
                <li>Conexión automática con MetaMask</li>
                <li>Detección de cambios de cuenta y red</li>
                <li>Manejo de errores y estados de carga</li>
                <li>Interfaz responsive con HeroUI</li>
                <li>Contexto global para el estado del wallet</li>
                <li>Tipos TypeScript completos</li>
                <li>Protección de rutas con WalletGuard</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Redes soportadas:</h3>
              <ul className="text-sm text-default-600 list-disc list-inside space-y-1">
                <li>Ethereum Mainnet (Chain ID: 1)</li>
                <li>Sepolia Testnet (Chain ID: 11155111)</li>
                <li>Polygon (Chain ID: 137)</li>
                <li>Mumbai Testnet (Chain ID: 80001)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Protección de rutas:</h3>
              <ul className="text-sm text-default-600 list-disc list-inside space-y-1">
                <li>Todas las páginas principales requieren wallet conectado</li>
                <li>Esta página de demo es siempre accesible</li>
                <li>Interfaz de conexión automática en todas las rutas protegidas</li>
                <li>Estados de carga y manejo de errores</li>
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
} 