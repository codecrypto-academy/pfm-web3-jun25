"use client";

import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { WalletState, WalletContextType } from '@/types/wallet';

export const useWallet = (): WalletContextType => {
  const [state, setState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
    chainId: null,
    balance: null,
  });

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
      alert('Por favor instala MetaMask para continuar');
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
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setState(prev => ({ ...prev, isConnecting: false }));
      
      if (error instanceof Error) {
        if (error.message.includes('User rejected')) {
          alert('Conexión cancelada por el usuario');
        } else {
          alert('Error al conectar wallet: ' + error.message);
        }
      }
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({
      address: null,
      isConnected: false,
      isConnecting: false,
      chainId: null,
      balance: null,
    });
  }, []);

  const switchNetwork = useCallback(async (chainId: number) => {
    if (typeof window === 'undefined' || !window.ethereum) {
      alert('MetaMask no está disponible');
      return;
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (error) {
      console.error('Error switching network:', error);
      alert('Error al cambiar de red');
    }
  }, []);

  useEffect(() => {
    checkIfWalletIsConnected();

    if (typeof window !== 'undefined' && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnect();
        } else {
          checkIfWalletIsConnected();
        }
      };

      const handleChainChanged = () => {
        checkIfWalletIsConnected();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [checkIfWalletIsConnected, disconnect]);

  return {
    ...state,
    connect,
    disconnect,
    switchNetwork,
  };
}; 