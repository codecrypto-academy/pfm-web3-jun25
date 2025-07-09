"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Chip } from "@heroui/chip";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/modal";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { useWalletContext } from "@/contexts/wallet-context";
import { useNotification } from "@/contexts/notification-context";
import { WelcomeHeader } from "@/components/welcome-header";
import { TransfersToFactoryService, TransferToFactory } from "./transfers-to-factory.service";

export default function TransfersToFactoryPage() {
  const { address, isConnected } = useWalletContext();
  const { showNotification } = useNotification();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { 
    isOpen: isDeleteModalOpen, 
    onOpen: onDeleteModalOpen, 
    onClose: onDeleteModalClose 
  } = useDisclosure();
  
  const [transfers, setTransfers] = useState<TransferToFactory[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingTransfer, setEditingTransfer] = useState<TransferToFactory | null>(null);
  const [transferToDelete, setTransferToDelete] = useState<TransferToFactory | null>(null);
  const [formData, setFormData] = useState({
    producerWallet: "",
    factoryWallet: "",
    quantity: "",
    unit: "kg"
  });

  const hasLoadedRef = useRef(false);

  // Cargar transfers al montar el componente
  useEffect(() => {
    if (isConnected && address && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadTransfers();
    } else if (!isConnected) {
      // Resetear el flag cuando se desconecta
      hasLoadedRef.current = false;
      setTransfers([]);
    }
  }, [isConnected, address]);

  // Listener para detectar cambios de cuenta en Metamask
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        // Usuario desconectó Metamask
        hasLoadedRef.current = false;
        setTransfers([]);
      } else if (accounts[0] !== address) {
        // Cambió de cuenta
        hasLoadedRef.current = false;
        setTransfers([]);
        // Recargar con la nueva cuenta
        setTimeout(() => {
          if (isConnected && accounts[0]) {
            loadTransfers(accounts[0]);
          }
        }, 100);
      }
    };

    const handleChainChanged = () => {
      // Recargar cuando cambia la red
      hasLoadedRef.current = false;
      setTransfers([]);
      setTimeout(() => {
        if (isConnected && address) {
          loadTransfers();
        }
      }, 100);
    };

    // Agregar listeners si Metamask está disponible
    if (typeof window !== 'undefined' && window.ethereum) {
      const ethereum = window.ethereum;
      ethereum.on('accountsChanged', handleAccountsChanged);
      ethereum.on('chainChanged', handleChainChanged);

      // Cleanup function
      return () => {
        ethereum.removeListener('accountsChanged', handleAccountsChanged);
        ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [address, isConnected]);

  const loadTransfers = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    
    setLoading(true);
    try {
      const response = await TransfersToFactoryService.getAllTransfersToFactory(targetAddress);
      
      if (response.success && response.data) {
        try {
          const transfersData = JSON.parse(response.data);
          const transfersArray = Array.isArray(transfersData) ? transfersData : [];
          
          // Ordenar transferencias por fecha de más recientes a más antiguas
          const sortedTransfers = transfersArray.sort((a, b) => {
            const dateA = new Date(a.creationDate).getTime();
            const dateB = new Date(b.creationDate).getTime();
            return dateB - dateA; // Orden descendente (más recientes primero)
          });
          
          setTransfers(sortedTransfers);
        } catch (e) {
          setTransfers([]);
        }
      } else {
        showNotification(response.message || 'Error al cargar transfers to factory', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;

    setLoading(true);
    try {
      let response;
      if (editingTransfer) {
        // Convertir la fecha de creación a timestamp en milisegundos para la API
        const timestamp = getTimestampFromDate(editingTransfer.creationDate);
        response = await TransfersToFactoryService.updateTransferToFactory(
          address, 
          formData.producerWallet, 
          formData.factoryWallet, 
          timestamp.toString(), 
          Number(formData.quantity), 
          formData.unit
        );
      } else {
        response = await TransfersToFactoryService.createTransferToFactory(
          address, 
          formData.producerWallet, 
          formData.factoryWallet, 
          Number(formData.quantity), 
          formData.unit
        );
      }

      if (response.success) {
        showNotification(
          editingTransfer ? 'Transfer to factory actualizado correctamente' : 'Transfer to factory creado correctamente',
          'success'
        );
        onClose();
        resetForm();
        loadTransfers();
      } else {
        showNotification(response.message || 'Error en la operación', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (transfer: TransferToFactory) => {
    setEditingTransfer(transfer);
    setFormData({
      producerWallet: transfer.producerWallet,
      factoryWallet: transfer.factoryWallet,
      quantity: transfer.quantity.toString(),
      unit: transfer.unit
    });
    onOpen();
  };

  // Función para convertir fecha ISO a timestamp en milisegundos
  const getTimestampFromDate = (dateString: string): number => {
    try {
      return new Date(dateString).getTime();
    } catch (error) {
      console.error('Error al convertir fecha a timestamp:', error);
      return Date.now(); // Fallback al timestamp actual
    }
  };

  const handleDeleteClick = (transfer: TransferToFactory) => {
    setTransferToDelete(transfer);
    onDeleteModalOpen();
  };

  const handleDeleteConfirm = async () => {
    if (!address || !transferToDelete) return;

    setLoading(true);
    try {
      // Convertir la fecha de creación a timestamp en milisegundos para la API
      const timestamp = getTimestampFromDate(transferToDelete.creationDate);
      const response = await TransfersToFactoryService.deleteTransferToFactory(
        address,
        transferToDelete.producerWallet, 
        transferToDelete.factoryWallet, 
        timestamp.toString()
      );

      if (response.success) {
        showNotification('Transfer to factory eliminado correctamente', 'success');
        loadTransfers();
        onDeleteModalClose();
        setTransferToDelete(null);
      } else {
        showNotification(response.message || 'Error al eliminar', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCancel = () => {
    onDeleteModalClose();
    setTransferToDelete(null);
  };

  const resetForm = () => {
    setFormData({ 
      producerWallet: "", 
      factoryWallet: "", 
      quantity: "", 
      unit: "kg" 
    });
    setEditingTransfer(null);
  };

  const handleOpenForm = () => {
    resetForm();
    onOpen();
  };

  const handleRefresh = () => {
    // Resetear el flag para forzar una nueva carga con firma fresca
    hasLoadedRef.current = false;
    loadTransfers();
  };

  // Función para formatear fechas ISO a formato legible
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return dateString; // Si hay error, devolver el string original
    }
  };



  if (!isConnected) {
    return <WelcomeHeader />;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🏭 Transferencias a Fábrica
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Gestiona las transferencias de productos desde productores hacia fábricas.
        </p>
      </div>

      {/* Botones de acción */}
      <div className="flex justify-end gap-2">
        <Button 
          color="secondary" 
          variant="flat"
          onPress={handleRefresh}
          isLoading={loading}
        >
          🔄 Refrescar
        </Button>
        <Button 
          color="primary" 
          onPress={handleOpenForm}
          isLoading={loading}
        >
          ➕ Agregar Transferencia
        </Button>
      </div>

      {/* Tabla de transfers */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">📋 Lista de Transferencias a Fábrica</h2>
        </CardHeader>
        <CardBody>
          {loading ? (
            <div className="text-center py-8">
              <p>Cargando transferencias...</p>
            </div>
          ) : transfers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-default-500">No hay transferencias registradas</p>
            </div>
          ) : (
            <Table aria-label="Tabla de transferencias a fábrica">
              <TableHeader>
                <TableColumn>CREADO POR</TableColumn>
                <TableColumn>PRODUCTOR</TableColumn>
                <TableColumn>FÁBRICA</TableColumn>
                <TableColumn>CANTIDAD</TableColumn>
                <TableColumn>UNIDAD</TableColumn>
                <TableColumn>FECHA</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>
              <TableBody>
                {transfers.map((transfer) => (
                  <TableRow key={`${transfer.producerWallet}-${transfer.factoryWallet}-${transfer.creationDate}`}>
                    <TableCell>
                      <Chip color="default" variant="flat" size="sm">
                        {transfer.signer.slice(0, 8)}...{transfer.signer.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Chip color="primary" variant="flat" size="sm">
                        {transfer.producerWallet.slice(0, 8)}...{transfer.producerWallet.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Chip color="secondary" variant="flat" size="sm">
                        {transfer.factoryWallet.slice(0, 8)}...{transfer.factoryWallet.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>{transfer.quantity}</TableCell>
                    <TableCell>{transfer.unit}</TableCell>
                    <TableCell>{formatDate(transfer.creationDate)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          color="primary" 
                          variant="flat"
                          onPress={() => handleEdit(transfer)}
                        >
                          ✏️ Editar
                        </Button>
                        <Button 
                          size="sm" 
                          color="danger" 
                          variant="flat"
                          onPress={() => handleDeleteClick(transfer)}
                        >
                          🗑️ Eliminar
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardBody>
      </Card>

      {/* Modal para crear/editar transfer */}
      <Modal isOpen={isOpen} onClose={onClose} size="2xl">
        <ModalContent>
          <form onSubmit={handleSubmit}>
            <ModalHeader>
              {editingTransfer ? '✏️ Editar Transferencia' : '➕ Nueva Transferencia'}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="Wallet del Productor"
                  placeholder="0x..."
                  value={formData.producerWallet}
                  onChange={(e) => setFormData({ ...formData, producerWallet: e.target.value })}
                  isRequired
                />
                <Input
                  label="Wallet de la Fábrica"
                  placeholder="0x..."
                  value={formData.factoryWallet}
                  onChange={(e) => setFormData({ ...formData, factoryWallet: e.target.value })}
                  isRequired
                />
                <Input
                  label="Cantidad"
                  placeholder="Cantidad a transferir"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  isRequired
                />
                <Input
                  label="Unidad"
                  placeholder="kg, ton, etc."
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  isRequired
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="flat" onPress={onClose}>
                Cancelar
              </Button>
              <Button 
                color="primary" 
                type="submit"
                isLoading={loading}
              >
                {editingTransfer ? 'Actualizar' : 'Crear'}
              </Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>

      {/* Modal de confirmación de eliminación */}
      <Modal isOpen={isDeleteModalOpen} onClose={handleDeleteCancel} size="md">
        <ModalContent>
          <ModalHeader>
            🗑️ Confirmar Eliminación
          </ModalHeader>
          <ModalBody>
            <div className="text-center py-4">
              <p className="text-lg mb-2">
                ¿Estás seguro de que quieres eliminar esta transferencia?
              </p>
                            {transferToDelete && (
                <div className="bg-default-100 rounded-lg p-4 mt-4">
                  <p className="font-semibold">Transferencia</p>
                  <p className="text-sm text-default-500">
                    Creado por: {transferToDelete.signer.slice(0, 8)}...{transferToDelete.signer.slice(-6)}
                  </p>
                  <p className="text-sm text-default-500">
                    Productor: {transferToDelete.producerWallet.slice(0, 8)}...{transferToDelete.producerWallet.slice(-6)}
                  </p>
                  <p className="text-sm text-default-500">
                    Fábrica: {transferToDelete.factoryWallet.slice(0, 8)}...{transferToDelete.factoryWallet.slice(-6)}
                  </p>
                  <p className="text-sm text-default-500">
                    Cantidad: {transferToDelete.quantity} {transferToDelete.unit}
                  </p>
                  <p className="text-sm text-default-500">
                    Fecha: {formatDate(transferToDelete.creationDate)}
                  </p>
                </div>
              )}
              <p className="text-sm text-default-500 mt-4">
                Esta acción no se puede deshacer.
              </p>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button 
              color="default" 
              variant="flat" 
              onPress={handleDeleteCancel}
              isDisabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              color="danger" 
              onPress={handleDeleteConfirm}
              isLoading={loading}
            >
              Eliminar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
} 