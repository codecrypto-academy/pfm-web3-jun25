"use client";

import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { useWalletContext } from "@/contexts/wallet-context";

export const WalletInfo = () => {
  const { address, isConnected, chainId, balance, disconnect } = useWalletContext();

  if (!isConnected || !address) {
    return null;
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatBalance = (balance: string) => {
    const num = parseFloat(balance);
    return num.toFixed(4);
  };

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

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col">
          <p className="text-md">Wallet Conectado</p>
          <p className="text-small text-default-500">
            {formatAddress(address)}
          </p>
        </div>
      </CardHeader>
      <CardBody>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-default-600">Red:</span>
            <Chip color="primary" variant="flat" size="sm">
              {getNetworkName(chainId || 0)}
            </Chip>
          </div>
          
          {balance && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-default-600">Balance:</span>
              <span className="text-sm font-medium">
                {formatBalance(balance)} ETH
              </span>
            </div>
          )}
          
          <Button
            color="danger"
            variant="flat"
            size="sm"
            onPress={disconnect}
            className="mt-2"
          >
            Desconectar Wallet
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}; 