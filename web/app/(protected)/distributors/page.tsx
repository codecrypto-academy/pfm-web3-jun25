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
import { DistributorsService, Distributor } from "./distributors.service";

export default function DistributorsPage() {
  const { address, isConnected } = useWalletContext();
  const { showNotification } = useNotification();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { 
    isOpen: isDeleteModalOpen, 
    onOpen: onDeleteModalOpen, 
    onClose: onDeleteModalClose 
  } = useDisclosure();
  
  const [distributors, setDistributors] = useState<Distributor[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingDistributor, setEditingDistributor] = useState<Distributor | null>(null);
  const [distributorToDelete, setDistributorToDelete] = useState<Distributor | null>(null);
  const [formData, setFormData] = useState({
    wallet: "",
    name: "",
    address: "",
    phone: "",
    email: ""
  });

  const hasLoadedRef = useRef(false);

  // Cargar distribuidores al montar el componente
  useEffect(() => {
    if (isConnected && address && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadDistributors();
    } else if (!isConnected) {
      hasLoadedRef.current = false;
      setDistributors([]);
    }
  }, [isConnected, address]);

  // Listener para detectar cambios de cuenta en Metamask
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        hasLoadedRef.current = false;
        setDistributors([]);
      } else if (accounts[0] !== address) {
        hasLoadedRef.current = false;
        setDistributors([]);
        setTimeout(() => {
          if (isConnected && accounts[0]) {
            loadDistributors(accounts[0]);
          }
        }, 100);
      }
    };

    const handleChainChanged = () => {
      hasLoadedRef.current = false;
      setDistributors([]);
      setTimeout(() => {
        if (isConnected && address) {
          loadDistributors();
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

  const loadDistributors = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    setLoading(true);
    try {
      const response = await DistributorsService.getAllDistributors(targetAddress);
      if (response.success && response.data) {
        try {
          const distributorsData = JSON.parse(response.data);
          setDistributors(Array.isArray(distributorsData) ? distributorsData : []);
        } catch (e) {
          setDistributors([]);
        }
      } else {
        showNotification(response.message || 'Error al cargar distribuidores', 'error');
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
      if (editingDistributor) {
        response = await DistributorsService.updateDistributor(
          address, formData.wallet, formData.name, formData.address, formData.phone, formData.email
        );
      } else {
        response = await DistributorsService.createDistributor(
          address, formData.wallet, formData.name, formData.address, formData.phone, formData.email
        );
      }
      if (response.success) {
        showNotification(
          editingDistributor ? 'Distribuidor actualizado correctamente' : 'Distribuidor creado correctamente',
          'success'
        );
        onClose();
        resetForm();
        loadDistributors();
      } else {
        showNotification(response.message || 'Error en la operación', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (distributor: Distributor) => {
    setEditingDistributor(distributor);
    setFormData({
      wallet: distributor.wallet,
      name: distributor.name,
      address: distributor.address,
      phone: distributor.phone,
      email: distributor.email
    });
    onOpen();
  };

  const handleDeleteClick = (distributor: Distributor) => {
    setDistributorToDelete(distributor);
    onDeleteModalOpen();
  };

  const handleDeleteConfirm = async () => {
    if (!address || !distributorToDelete) return;
    setLoading(true);
    try {
      const response = await DistributorsService.deleteDistributor(distributorToDelete.wallet, address);
      if (response.success) {
        showNotification('Distribuidor eliminado correctamente', 'success');
        loadDistributors();
        onDeleteModalClose();
        setDistributorToDelete(null);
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
    setDistributorToDelete(null);
  };

  const resetForm = () => {
    setFormData({ wallet: "", name: "", address: "", phone: "", email: "" });
    setEditingDistributor(null);
  };

  const handleOpenForm = () => {
    resetForm();
    onOpen();
  };

  const handleRefresh = () => {
    hasLoadedRef.current = false;
    loadDistributors();
  };

  if (!isConnected) {
    return <WelcomeHeader />;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🚚 Gestión de Distribuidores
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Gestiona los distribuidores del sistema de trazabilidad de productos.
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
          ➕ Agregar Distribuidor
        </Button>
      </div>
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">🚚 Lista de Distribuidores</h2>
        </CardHeader>
        <CardBody>
          {loading ? (
            <div className="text-center py-8">
              <p>Cargando distribuidores...</p>
            </div>
          ) : distributors.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-default-500">No hay distribuidores registrados</p>
            </div>
          ) : (
            <Table aria-label="Tabla de distribuidores">
              <TableHeader>
                <TableColumn>WALLET</TableColumn>
                <TableColumn>NOMBRE</TableColumn>
                <TableColumn>EMAIL</TableColumn>
                <TableColumn>DIRECCIÓN</TableColumn>
                <TableColumn>TELÉFONO</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>
              <TableBody>
                {distributors.map((distributor) => (
                  <TableRow key={distributor.wallet}>
                    <TableCell>
                      <Chip color="primary" variant="flat" size="sm">
                        {distributor.wallet.slice(0, 8)}...{distributor.wallet.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>{distributor.name}</TableCell>
                    <TableCell>{distributor.email}</TableCell>
                    <TableCell>{distributor.address}</TableCell>
                    <TableCell>{distributor.phone}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          color="primary" 
                          variant="flat"
                          onPress={() => handleEdit(distributor)}
                        >
                          ✏️ Editar
                        </Button>
                        <Button 
                          size="sm" 
                          color="danger" 
                          variant="flat"
                          onPress={() => handleDeleteClick(distributor)}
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
              {editingDistributor ? '✏️ Editar Distribuidor' : '➕ Nuevo Distribuidor'}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="Wallet Address"
                  placeholder="0x..."
                  value={formData.wallet}
                  onChange={(e) => setFormData({ ...formData, wallet: e.target.value })}
                  isRequired
                  isDisabled={!!editingDistributor}
                />
                <Input
                  label="Nombre"
                  placeholder="Nombre del distribuidor"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  isRequired
                />
                <Input
                  label="Dirección"
                  placeholder="Dirección física del distribuidor"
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
                {editingDistributor ? 'Actualizar' : 'Crear'}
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
                ¿Estás seguro de que quieres eliminar este distribuidor?
              </p>
              {distributorToDelete && (
                <div className="bg-default-100 rounded-lg p-4 mt-4">
                  <p className="font-semibold">{distributorToDelete.name}</p>
                  <p className="text-sm text-default-500">{distributorToDelete.email}</p>
                  <p className="text-sm text-default-500">{distributorToDelete.address}</p>
                  <p className="text-sm text-default-500">{distributorToDelete.phone}</p>
                  <Chip color="primary" variant="flat" size="sm" className="mt-2">
                    {distributorToDelete.wallet.slice(0, 8)}...{distributorToDelete.wallet.slice(-6)}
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