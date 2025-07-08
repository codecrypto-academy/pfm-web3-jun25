"use client";

import { useRouter } from "next/navigation";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { WalletInfo } from "@/components/wallet-info";
import { useWalletContext } from "@/contexts/wallet-context";
import { WelcomeHeader } from "@/components/welcome-header";

export default function HomePage() {
  const router = useRouter();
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
        <WelcomeHeader />
    );
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Header de Bienvenida */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🎉 ¡Bienvenido!
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Tu wallet está conectado y listo para interactuar con la blockchain. 
          <br/> Explora las funcionalidades disponibles a continuación.
        </p>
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

      
      {/* Acciones Rápidas */}
      <Card className="w-full">
        <CardHeader>
          <h2 className="text-2xl font-semibold m-auto">⚡ Acciones Rápidas</h2>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-3 gap-4">
            <Button color="primary" variant="flat" onPress={() => router.push('/admins')} className="h-12">
              Gestión de Administradores
            </Button>
            <Button color="primary" variant="flat" onPress={() => router.push('/producers')} className="h-12">
              Gestión de Productores
            </Button>
            <Button color="primary" variant="flat" onPress={() => router.push('/factories')} className="h-12">
              Gestión de Fábricas
            </Button>
            <Button color="primary" variant="flat" onPress={() => router.push('/distributors')} className="h-12">
              Gestión de Distribuidores
            </Button>
            <Button color="primary" variant="flat" onPress={() => router.push('/retailers')} className="h-12">
              Gestión de Minoristas
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
} 