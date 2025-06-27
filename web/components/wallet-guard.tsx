"use client";

import { ReactNode, useEffect, useRef } from "react";
import { useWalletContext } from "@/contexts/wallet-context";
import { useNotification } from "@/contexts/notification-context";

interface WalletGuardProps {
  children: ReactNode;
  showNotification?: boolean;
}

export const WalletGuard = ({ children, showNotification = true }: WalletGuardProps) => {
  const { isConnected } = useWalletContext();
  const { showNotification: showNotif } = useNotification();
  const hasShownNotification = useRef(false);

  useEffect(() => {
    if (!isConnected && showNotification && !hasShownNotification.current) {
      hasShownNotification.current = true;
      showNotif('Por favor conecta tu wallet de MetaMask para acceder a todas las funcionalidades', 'warning', 6000);
    } else if (isConnected) {
      hasShownNotification.current = false;
    }
  }, [isConnected, showNotification, showNotif]);

  return <>{children}</>;
}; 