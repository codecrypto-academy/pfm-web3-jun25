"use client";

import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { WalletInfo } from "@/components/wallet-info";
import { useWalletContext } from "@/contexts/wallet-context";

export default function HomePage() {
  const { address, chainId, balance, isConnected } = useWalletContext();

  const getNetworkName = (chainId: number) => {
    switch (chainId) {
      case 1:
        return "Ethereum Mainnet";
      case 11155111:
        return "Sepolia Testnet";
      case 137:
        return "Polygon";
      case 80001:
        return "Mumbai Testnet";
      default:
        return `Chain ID: ${chainId}`;
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!isConnected) {
    return (
      <div className="flex flex-col gap-8 py-8">
        {/* Header de Bienvenida */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            🚀 Bienvenido a la App Web3 <br /> de trazabilidad de productos
          </h1>
          <p className="text-lg text-default-600 max-w-2xl mx-auto">
            Esta aplicación necesita que conectes tu wallet de MetaMask para acceder a todas las funcionalidades disponibles.
          </p>
        </div>

      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Header de Bienvenida */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🎉 ¡Bienvenido a la App Web3!
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Tu wallet está conectado y listo para interactuar con la blockchain. 
          Explora las funcionalidades disponibles a continuación.
        </p>
      </div>

      {/* Información del Wallet */}
      <div className="flex justify-center">
        <WalletInfo />
      </div>

      {/* Estadísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardBody className="text-center py-6">
            <div className="text-2xl font-bold text-primary mb-2">
              {formatAddress(address || "")}
            </div>
            <p className="text-sm text-default-500">Dirección Conectada</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center py-6">
            <div className="text-2xl font-bold text-success mb-2">
              {balance ? `${parseFloat(balance).toFixed(4)}` : "0.0000"}
            </div>
            <p className="text-sm text-default-500">Balance ETH</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center py-6">
            <Chip color="primary" variant="flat" className="text-lg">
              {getNetworkName(chainId || 0)}
            </Chip>
            <p className="text-sm text-default-500 mt-2">Red Actual</p>
          </CardBody>
        </Card>
      </div>

      {/* Funcionalidades Disponibles */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">🚀 Funcionalidades Disponibles</h2>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="font-semibold">Transacciones</h3>
              <p className="text-sm text-default-600">
                Envía y recibe ETH y tokens de forma segura
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold">Smart Contracts</h3>
              <p className="text-sm text-default-600">
                Interactúa con contratos inteligentes
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold">DeFi</h3>
              <p className="text-sm text-default-600">
                Accede a protocolos de finanzas descentralizadas
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2" />
                </svg>
              </div>
              <h3 className="font-semibold">NFTs</h3>
              <p className="text-sm text-default-600">
                Gestiona tus tokens no fungibles
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold">Análisis</h3>
              <p className="text-sm text-default-600">
                Visualiza tu actividad en la blockchain
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold">Configuración</h3>
              <p className="text-sm text-default-600">
                Personaliza tu experiencia Web3
              </p>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Acciones Rápidas */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">⚡ Acciones Rápidas</h2>
        </CardHeader>
        <CardBody>
          <div className="flex flex-wrap gap-4">
            <Button color="primary" variant="flat">
              Ver Transacciones
            </Button>
            <Button color="secondary" variant="flat">
              Cambiar Red
            </Button>
            <Button color="success" variant="flat">
              Enviar ETH
            </Button>
            <Button color="warning" variant="flat">
              Explorar DeFi
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
} 