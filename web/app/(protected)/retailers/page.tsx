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
import { RetailersService, Retailer } from "./retailers.service";

export default function RetailersPage() {
  const { address, isConnected } = useWalletContext();
  const { showNotification } = useNotification();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { 
    isOpen: isDeleteModalOpen, 
    onOpen: onDeleteModalOpen, 
    onClose: onDeleteModalClose 
  } = useDisclosure();
  
  const [retailers, setRetailers] = useState<Retailer[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingRetailer, setEditingRetailer] = useState<Retailer | null>(null);
  const [retailerToDelete, setRetailerToDelete] = useState<Retailer | null>(null);
  const [formData, setFormData] = useState({
    wallet: "",
    name: "",
    address: "",
    phone: "",
    email: ""
  });

  const hasLoadedRef = useRef(false);

  // Cargar minoristas al montar el componente
  useEffect(() => {
    if (isConnected && address && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadRetailers();
    } else if (!isConnected) {
      hasLoadedRef.current = false;
      setRetailers([]);
    }
  }, [isConnected, address]);

  // Listener para detectar cambios de cuenta en Metamask
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        hasLoadedRef.current = false;
        setRetailers([]);
      } else if (accounts[0] !== address) {
        hasLoadedRef.current = false;
        setRetailers([]);
        setTimeout(() => {
          if (isConnected && accounts[0]) {
            loadRetailers(accounts[0]);
          }
        }, 100);
      }
    };

    const handleChainChanged = () => {
      hasLoadedRef.current = false;
      setRetailers([]);
      setTimeout(() => {
        if (isConnected && address) {
          loadRetailers();
        }
      }, 100);
    };

    if (typeof window !== 'undefined' && window.ethereum) {
      const ethereum = window.ethereum;
      ethereum.on('accountsChanged', handleAccountsChanged);
      ethereum.on('chainChanged', handleChainChanged);
      return () => {
        ethereum.removeListener('accountsChanged', handleAccountsChanged);
        ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [address, isConnected]);

  const loadRetailers = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    setLoading(true);
    try {
      const response = await RetailersService.getAllRetailers(targetAddress);
      if (response.success && response.data) {
        try {
          const retailersData = JSON.parse(response.data);
          setRetailers(Array.isArray(retailersData) ? retailersData : []);
        } catch (e) {
          setRetailers([]);
        }
      } else {
        showNotification(response.message || 'Error al cargar minoristas', 'error');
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
      if (editingRetailer) {
        response = await RetailersService.updateRetailer(
          address, formData.wallet, formData.name, formData.address, formData.phone, formData.email
        );
      } else {
        response = await RetailersService.createRetailer(
          address, formData.wallet, formData.name, formData.address, formData.phone, formData.email
        );
      }
      if (response.success) {
        showNotification(
          editingRetailer ? 'Minorista actualizado correctamente' : 'Minorista creado correctamente',
          'success'
        );
        onClose();
        resetForm();
        loadRetailers();
      } else {
        showNotification(response.message || 'Error en la operación', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (retailer: Retailer) => {
    setEditingRetailer(retailer);
    setFormData({
      wallet: retailer.wallet,
      name: retailer.name,
      address: retailer.address,
      phone: retailer.phone,
      email: retailer.email
    });
    onOpen();
  };

  const handleDeleteClick = (retailer: Retailer) => {
    setRetailerToDelete(retailer);
    onDeleteModalOpen();
  };

  const handleDeleteConfirm = async () => {
    if (!address || !retailerToDelete) return;
    setLoading(true);
    try {
      const response = await RetailersService.deleteRetailer(retailerToDelete.wallet, address);
      if (response.success) {
        showNotification('Minorista eliminado correctamente', 'success');
        loadRetailers();
        onDeleteModalClose();
        setRetailerToDelete(null);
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
    setRetailerToDelete(null);
  };

  const resetForm = () => {
    setFormData({ wallet: "", name: "", address: "", phone: "", email: "" });
    setEditingRetailer(null);
  };

  const handleOpenForm = () => {
    resetForm();
    onOpen();
  };

  const handleRefresh = () => {
    hasLoadedRef.current = false;
    loadRetailers();
  };

  if (!isConnected) {
    return <WelcomeHeader />;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🏪 Gestión de Minoristas
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Gestiona los minoristas del sistema de trazabilidad de productos.
        </p>
      </div>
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
          ➕ Agregar Minorista
        </Button>
      </div>
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">🏪 Lista de Minoristas</h2>
        </CardHeader>
        <CardBody>
          {loading ? (
            <div className="text-center py-8">
              <p>Cargando minoristas...</p>
            </div>
          ) : retailers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-default-500">No hay minoristas registrados</p>
            </div>
          ) : (
            <Table aria-label="Tabla de minoristas">
              <TableHeader>
                <TableColumn>WALLET</TableColumn>
                <TableColumn>NOMBRE</TableColumn>
                <TableColumn>EMAIL</TableColumn>
                <TableColumn>DIRECCIÓN</TableColumn>
                <TableColumn>TELÉFONO</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>
              <TableBody>
                {retailers.map((retailer) => (
                  <TableRow key={retailer.wallet}>
                    <TableCell>
                      <Chip color="primary" variant="flat" size="sm">
                        {retailer.wallet.slice(0, 8)}...{retailer.wallet.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>{retailer.name}</TableCell>
                    <TableCell>{retailer.email}</TableCell>
                    <TableCell>{retailer.address}</TableCell>
                    <TableCell>{retailer.phone}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          color="primary" 
                          variant="flat"
                          onPress={() => handleEdit(retailer)}
                        >
                          ✏️ Editar
                        </Button>
                        <Button 
                          size="sm" 
                          color="danger" 
                          variant="flat"
                          onPress={() => handleDeleteClick(retailer)}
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
      <Modal isOpen={isOpen} onClose={onClose} size="2xl">
        <ModalContent>
          <form onSubmit={handleSubmit}>
            <ModalHeader>
              {editingRetailer ? '✏️ Editar Minorista' : '➕ Nuevo Minorista'}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="Wallet Address"
                  placeholder="0x..."
                  value={formData.wallet}
                  onChange={(e) => setFormData({ ...formData, wallet: e.target.value })}
                  isRequired
                  isDisabled={!!editingRetailer}
                />
                <Input
                  label="Nombre"
                  placeholder="Nombre del minorista"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  isRequired
                />
                <Input
                  label="Dirección"
                  placeholder="Dirección física del minorista"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  isRequired
                />
                <Input
                  label="Teléfono"
                  placeholder="+1234567890"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  isRequired
                />
                <Input
                  label="Email"
                  placeholder="email@ejemplo.com"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                {editingRetailer ? 'Actualizar' : 'Crear'}
              </Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
      <Modal isOpen={isDeleteModalOpen} onClose={handleDeleteCancel} size="md">
        <ModalContent>
          <ModalHeader>
            🗑️ Confirmar Eliminación
          </ModalHeader>
          <ModalBody>
            <div className="text-center py-4">
              <p className="text-lg mb-2">
                ¿Estás seguro de que quieres eliminar este minorista?
              </p>
              {retailerToDelete && (
                <div className="bg-default-100 rounded-lg p-4 mt-4">
                  <p className="font-semibold">{retailerToDelete.name}</p>
                  <p className="text-sm text-default-500">{retailerToDelete.email}</p>
                  <p className="text-sm text-default-500">{retailerToDelete.address}</p>
                  <p className="text-sm text-default-500">{retailerToDelete.phone}</p>
                  <Chip color="primary" variant="flat" size="sm" className="mt-2">
                    {retailerToDelete.wallet.slice(0, 8)}...{retailerToDelete.wallet.slice(-6)}
                  </Chip>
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