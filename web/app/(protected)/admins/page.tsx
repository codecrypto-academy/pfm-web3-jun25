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
import { AdminsService, Admin } from "./admins.service";

export default function AdminsPage() {
  const { address, isConnected } = useWalletContext();
  const { showNotification } = useNotification();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { 
    isOpen: isDeleteModalOpen, 
    onOpen: onDeleteModalOpen, 
    onClose: onDeleteModalClose 
  } = useDisclosure();
  
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);
  const [adminToDelete, setAdminToDelete] = useState<Admin | null>(null);
  const [formData, setFormData] = useState({
    wallet: "",
    name: "",
    email: ""
  });

  const hasLoadedRef = useRef(false);

  // Cargar administradores al montar el componente
  useEffect(() => {
    if (isConnected && address && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadAdmins();
    } else if (!isConnected) {
      // Resetear el flag cuando se desconecta
      hasLoadedRef.current = false;
      setAdmins([]);
    }
  }, [isConnected, address]);

  // Listener para detectar cambios de cuenta en Metamask
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        // Usuario desconectó Metamask
        hasLoadedRef.current = false;
        setAdmins([]);
      } else if (accounts[0] !== address) {
        // Cambió de cuenta
        hasLoadedRef.current = false;
        setAdmins([]);
        // Recargar con la nueva cuenta
        setTimeout(() => {
          if (isConnected && accounts[0]) {
            loadAdmins(accounts[0]);
          }
        }, 100);
      }
    };

    const handleChainChanged = () => {
      // Recargar cuando cambia la red
      hasLoadedRef.current = false;
      setAdmins([]);
      setTimeout(() => {
        if (isConnected && address) {
          loadAdmins();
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

  const loadAdmins = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    
    setLoading(true);
    try {
      const response = await AdminsService.getAllAdmins(targetAddress);
      
      if (response.success && response.data) {
        try {
          const adminsData = JSON.parse(response.data);
          setAdmins(Array.isArray(adminsData) ? adminsData : []);
        } catch (e) {
          setAdmins([]);
        }
      } else {
        showNotification(response.message || 'Error al cargar administradores', 'error');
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
      if (editingAdmin) {
        response = await AdminsService.updateAdmin(
          address, formData.wallet, formData.name, formData.email
        );
      } else {
        response = await AdminsService.createAdmin(
          address, formData.wallet, formData.name, formData.email
        );
      }

      if (response.success) {
        showNotification(
          editingAdmin ? 'Administrador actualizado correctamente' : 'Administrador creado correctamente',
          'success'
        );
        onClose();
        resetForm();
        loadAdmins();
      } else {
        showNotification(response.message || 'Error en la operación', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (admin: Admin) => {
    setEditingAdmin(admin);
    setFormData({
      wallet: admin.wallet,
      name: admin.name,
      email: admin.email
    });
    onOpen();
  };

  const handleDeleteClick = (admin: Admin) => {
    setAdminToDelete(admin);
    onDeleteModalOpen();
  };

  const handleDeleteConfirm = async () => {
    if (!address || !adminToDelete) return;

    setLoading(true);
    try {
      const response = await AdminsService.deleteAdmin(adminToDelete.wallet, address);

      if (response.success) {
        showNotification('Administrador eliminado correctamente', 'success');
        loadAdmins();
        onDeleteModalClose();
        setAdminToDelete(null);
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
    setAdminToDelete(null);
  };

  const resetForm = () => {
    setFormData({ wallet: "", name: "", email: "" });
    setEditingAdmin(null);
  };

  const handleOpenForm = () => {
    resetForm();
    onOpen();
  };

  const handleRefresh = () => {
    // Resetear el flag para forzar una nueva carga con firma fresca
    hasLoadedRef.current = false;
    loadAdmins();
  };

  if (!isConnected) {
    return <WelcomeHeader />;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          👥 Gestión de Administradores
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Gestiona los administradores del sistema de trazabilidad de productos.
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
          ➕ Agregar Administrador
        </Button>
      </div>

      {/* Tabla de administradores */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">📋 Lista de Administradores</h2>
        </CardHeader>
        <CardBody>
          {loading ? (
            <div className="text-center py-8">
              <p>Cargando administradores...</p>
            </div>
          ) : admins.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-default-500">No hay administradores registrados</p>
            </div>
          ) : (
            <Table aria-label="Tabla de administradores">
              <TableHeader>
                <TableColumn>WALLET</TableColumn>
                <TableColumn>NOMBRE</TableColumn>
                <TableColumn>EMAIL</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>
              <TableBody>
                {admins.map((admin) => (
                  <TableRow key={admin.wallet}>
                    <TableCell>
                      <Chip color="primary" variant="flat" size="sm">
                        {admin.wallet.slice(0, 8)}...{admin.wallet.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>{admin.name}</TableCell>
                    <TableCell>{admin.email}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          color="primary" 
                          variant="flat"
                          onPress={() => handleEdit(admin)}
                        >
                          ✏️ Editar
                        </Button>
                        <Button 
                          size="sm" 
                          color="danger" 
                          variant="flat"
                          onPress={() => handleDeleteClick(admin)}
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

      {/* Modal para crear/editar administrador */}
      <Modal isOpen={isOpen} onClose={onClose} size="2xl">
        <ModalContent>
          <form onSubmit={handleSubmit}>
            <ModalHeader>
              {editingAdmin ? '✏️ Editar Administrador' : '➕ Nuevo Administrador'}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="Wallet Address"
                  placeholder="0x..."
                  value={formData.wallet}
                  onChange={(e) => setFormData({ ...formData, wallet: e.target.value })}
                  isRequired
                  isDisabled={!!editingAdmin} // No permitir editar wallet
                />
                <Input
                  label="Nombre"
                  placeholder="Nombre del administrador"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                {editingAdmin ? 'Actualizar' : 'Crear'}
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
                ¿Estás seguro de que quieres eliminar este administrador?
              </p>
              {adminToDelete && (
                <div className="bg-default-100 rounded-lg p-4 mt-4">
                  <p className="font-semibold">{adminToDelete.name}</p>
                  <p className="text-sm text-default-500">{adminToDelete.email}</p>
                  <Chip color="primary" variant="flat" size="sm" className="mt-2">
                    {adminToDelete.wallet.slice(0, 8)}...{adminToDelete.wallet.slice(-6)}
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