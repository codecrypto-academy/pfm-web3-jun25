"use client";

import { Button } from "@heroui/button";
import { useWallet } from "@/hooks/useWallet";

export const WalletButton = () => {
  const { address, isConnected, isConnecting, connect, disconnect, balance } = useWallet();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatBalance = (balance: string) => {
    const num = parseFloat(balance);
    return num.toFixed(4);
  };

  if (isConnecting) {
    return (
      <Button
        color="primary"
        variant="flat"
        isLoading
        disabled
      >
        Conectando...
      </Button>
    );
  }

  const handleAddressClick = async () => {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        // Solicitar cambio de cuenta en Metamask
        await window.ethereum.request({
          method: 'wallet_requestPermissions',
          params: [{ eth_accounts: {} }]
        });
      } catch (error) {
        console.error('Error al solicitar cambio de cuenta:', error);
      }
    }
  };

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <div className="text-right">
          <div 
            className="text-sm font-medium cursor-pointer hover:text-primary transition-colors"
            onClick={handleAddressClick}
            title="Haz clic para cambiar de cuenta"
          >
            {formatAddress(address)}
          </div>
          {balance && (
            <div className="text-xs text-default-500">
              {formatBalance(balance)} ETH
            </div>
          )}
        </div>
        <Button
          color="danger"
          variant="flat"
          size="sm"
          onPress={disconnect}
        >
          Desconectar
        </Button>
      </div>
    );
  }

  return (
    <Button
      color="primary"
      variant="flat"
      onPress={connect}
    >
      Conectar Wallet
    </Button>
  );
}; 