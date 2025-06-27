"use client";

import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { useNotification } from '@/contexts/notification-context';
import { WalletState, WalletContextType } from '@/types/wallet';

export const useWallet = (): WalletContextType => {
  const [state, setState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
    chainId: null,
    balance: null,
  });

  const { showNotification } = useNotification();

  const checkIfWalletIsConnected = useCallback(async () => {
    try {
      if (typeof window !== 'undefined' && window.ethereum) {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        
        if (accounts.length > 0) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const balance = await provider.getBalance(accounts[0]);
          
          setState({
            address: accounts[0],
            isConnected: true,
            isConnecting: false,
            chainId: parseInt(chainId, 16),
            balance: ethers.formatEther(balance),
          });
        }
      }
    } catch (error) {
      console.error('Error checking wallet connection:', error);
    }
  }, []);

  const connect = useCallback(async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      showNotification('Por favor instala MetaMask para continuar', 'error');
      return;
    }

    try {
      setState(prev => ({ ...prev, isConnecting: true }));
      
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });
      
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(accounts[0]);
      
      setState({
        address: accounts[0],
        isConnected: true,
        isConnecting: false,
        chainId: parseInt(chainId, 16),
        balance: ethers.formatEther(balance),
      });

      showNotification('Wallet conectado exitosamente', 'success');
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setState(prev => ({ ...prev, isConnecting: false }));
      
      if (error instanceof Error) {
        if (error.message.includes('User rejected')) {
          showNotification('Conexión cancelada por el usuario', 'warning');
        } else {
          showNotification('Error al conectar wallet: ' + error.message, 'error');
        }
      }
    }
  }, [showNotification]);

  const disconnect = useCallback(async () => {
    try {
      if (typeof window !== 'undefined' && window.ethereum) {
        // Método 1: Intentar revocar permisos (funciona en algunas versiones de MetaMask)
        try {
          await window.ethereum.request({
            method: 'wallet_revokePermissions',
            params: [{ eth_accounts: {} }]
          });
          showNotification('Permisos de MetaMask revocados', 'success');
        } catch (error) {
          console.log('No se pudieron revocar permisos de MetaMask:', error);
        }

        // Método 2: Intentar desconectar usando el método de desconexión
        try {
          if (window.ethereum.disconnect) {
            await window.ethereum.disconnect();
            showNotification('MetaMask desconectado', 'success');
          }
        } catch (error) {
          console.log('MetaMask no soporta desconexión directa:', error);
        }

        // Método 3: Limpiar el estado de la aplicación
        // Esto es lo que siempre hacemos para asegurar que la app sepa que está desconectada
      }
    } catch (error) {
      console.log('Error al intentar desconectar de MetaMask:', error);
    }

    // Siempre limpiar el estado local
    setState({
      address: null,
      isConnected: false,
      isConnecting: false,
      chainId: null,
      balance: null,
    });
    
    showNotification('Wallet desconectado de la aplicación', 'warning');
  }, [showNotification]);

  const switchNetwork = useCallback(async (chainId: number) => {
    if (typeof window === 'undefined' || !window.ethereum) {
      showNotification('MetaMask no está disponible', 'error');
      return;
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
      showNotification('Red cambiada exitosamente', 'success');
    } catch (error) {
      console.error('Error switching network:', error);
      showNotification('Error al cambiar de red', 'error');
    }
  }, [showNotification]);

  useEffect(() => {
    checkIfWalletIsConnected();

    if (typeof window !== 'undefined' && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          // Si no hay cuentas, el usuario se desconectó de MetaMask
          setState({
            address: null,
            isConnected: false,
            isConnecting: false,
            chainId: null,
            balance: null,
          });
          showNotification('MetaMask desconectado', 'warning');
        } else {
          checkIfWalletIsConnected();
        }
      };

      const handleChainChanged = () => {
        checkIfWalletIsConnected();
        showNotification('Red cambiada', 'success');
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [checkIfWalletIsConnected, showNotification]);

  return {
    ...state,
    connect,
    disconnect,
    switchNetwork,
  };
}; 