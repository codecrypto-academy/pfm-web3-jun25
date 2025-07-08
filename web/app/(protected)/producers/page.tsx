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
import { ProducersService, Producer } from "./producers.service";

export default function ProducersPage() {
  const { address, isConnected } = useWalletContext();
  const { showNotification } = useNotification();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { 
    isOpen: isDeleteModalOpen, 
    onOpen: onDeleteModalOpen, 
    onClose: onDeleteModalClose 
  } = useDisclosure();
  
  const [producers, setProducers] = useState<Producer[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingProducer, setEditingProducer] = useState<Producer | null>(null);
  const [producerToDelete, setProducerToDelete] = useState<Producer | null>(null);
  const [formData, setFormData] = useState({
    wallet: "",
    name: "",
    address: "",
    phone: "",
    email: "",
    certifications: ""
  });
  const [certificationsList, setCertificationsList] = useState<Array<{key: string, value: string}>>([]);
  const [newCertKey, setNewCertKey] = useState("");
  const [newCertValue, setNewCertValue] = useState("");

  const hasLoadedRef = useRef(false);

  // Cargar productores al montar el componente
  useEffect(() => {
    if (isConnected && address && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadProducers();
    } else if (!isConnected) {
      // Resetear el flag cuando se desconecta
      hasLoadedRef.current = false;
      setProducers([]);
    }
  }, [isConnected, address]);

  // Listener para detectar cambios de cuenta en Metamask
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        // Usuario desconectó Metamask
        hasLoadedRef.current = false;
        setProducers([]);
      } else if (accounts[0] !== address) {
        // Cambió de cuenta
        hasLoadedRef.current = false;
        setProducers([]);
        // Recargar con la nueva cuenta
        setTimeout(() => {
          if (isConnected && accounts[0]) {
            loadProducers(accounts[0]);
          }
        }, 100);
      }
    };

    const handleChainChanged = () => {
      // Recargar cuando cambia la red
      hasLoadedRef.current = false;
      setProducers([]);
      setTimeout(() => {
        if (isConnected && address) {
          loadProducers();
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

  const loadProducers = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    
    setLoading(true);
    try {
      const response = await ProducersService.getAllProducers(targetAddress);
      
      if (response.success && response.data) {
        try {
          const producersData = JSON.parse(response.data);
          setProducers(Array.isArray(producersData) ? producersData : []);
        } catch (e) {
          setProducers([]);
        }
      } else {
        showNotification(response.message || 'Error al cargar productores', 'error');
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
      // Convertir certificaciones a JSON
      const certificationsJSON = convertCertificationsToJSON(certificationsList);
      
      let response;
      if (editingProducer) {
        response = await ProducersService.updateProducer(
          address, formData.wallet, formData.name, formData.address, formData.phone, formData.email, certificationsJSON
        );
      } else {
        response = await ProducersService.createProducer(
          address, formData.wallet, formData.name, formData.address, formData.phone, formData.email, certificationsJSON
        );
      }

      if (response.success) {
        showNotification(
          editingProducer ? 'Productor actualizado correctamente' : 'Productor creado correctamente',
          'success'
        );
        onClose();
        resetForm();
        loadProducers();
      } else {
        showNotification(response.message || 'Error en la operación', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (producer: Producer) => {
    setEditingProducer(producer);
    setFormData({
      wallet: producer.wallet,
      name: producer.name,
      address: producer.address,
      phone: producer.phone,
      email: producer.email,
      certifications: producer.certifications
    });
    // Cargar certificaciones en formato de lista
    setCertificationsList(parseCertificationsFromJSON(producer.certifications));
    onOpen();
  };

  const handleDeleteClick = (producer: Producer) => {
    setProducerToDelete(producer);
    onDeleteModalOpen();
  };

  const handleDeleteConfirm = async () => {
    if (!address || !producerToDelete) return;

    setLoading(true);
    try {
      const response = await ProducersService.deleteProducer(producerToDelete.wallet, address);

      if (response.success) {
        showNotification('Productor eliminado correctamente', 'success');
        loadProducers();
        onDeleteModalClose();
        setProducerToDelete(null);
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
    setProducerToDelete(null);
  };

  const resetForm = () => {
    setFormData({ wallet: "", name: "", address: "", phone: "", email: "", certifications: "" });
    setCertificationsList([]);
    setNewCertKey("");
    setNewCertValue("");
    setEditingProducer(null);
  };

  const addCertification = () => {
    if (newCertKey.trim() && newCertValue.trim()) {
      setCertificationsList([...certificationsList, { key: newCertKey.trim(), value: newCertValue.trim() }]);
      setNewCertKey("");
      setNewCertValue("");
    }
  };

  const removeCertification = (index: number) => {
    setCertificationsList(certificationsList.filter((_, i) => i !== index));
  };

  const convertCertificationsToJSON = (certList: Array<{key: string, value: string}>) => {
    const certObject: {[key: string]: string} = {};
    certList.forEach(cert => {
      certObject[cert.key] = cert.value;
    });
    const ret = '"' + JSON.stringify(certObject).replace(/"/g, '\\"') + '"';
    return ret;
  };

  const parseCertificationsFromJSON = (jsonString: string) => {
    try {
      if (!jsonString || jsonString.trim() === '') {
        return [];
      }
      const certObject = JSON.parse(jsonString);
      if (typeof certObject === 'object' && certObject !== null) {
        return Object.entries(certObject).map(([key, value]) => ({
          key: String(key),
          value: String(value)
        }));
      }
      return [];
    } catch (e) {
      return [];
    }
  };

  const handleOpenForm = () => {
    resetForm();
    onOpen();
  };

  const handleRefresh = () => {
    // Resetear el flag para forzar una nueva carga con firma fresca
    hasLoadedRef.current = false;
    loadProducers();
  };

  if (!isConnected) {
    return <WelcomeHeader />;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🌾 Gestión de Productores
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Gestiona los productores del sistema de trazabilidad de productos.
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
          ➕ Agregar Productor
        </Button>
      </div>

      {/* Tabla de productores */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">📋 Lista de Productores</h2>
        </CardHeader>
        <CardBody>
          {loading ? (
            <div className="text-center py-8">
              <p>Cargando productores...</p>
            </div>
          ) : producers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-default-500">No hay productores registrados</p>
            </div>
          ) : (
            <Table aria-label="Tabla de productores">
              <TableHeader>
                <TableColumn>WALLET</TableColumn>
                <TableColumn>NOMBRE</TableColumn>
                <TableColumn>EMAIL</TableColumn>
                <TableColumn>DIRECCIÓN</TableColumn>
                <TableColumn>TELÉFONO</TableColumn>
                <TableColumn>CERTIFICACIONES</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>
              <TableBody>
                {producers.map((producer) => (
                  <TableRow key={producer.wallet}>
                    <TableCell>
                      <Chip color="primary" variant="flat" size="sm">
                        {producer.wallet.slice(0, 8)}...{producer.wallet.slice(-6)}
                      </Chip>
                    </TableCell>
                    <TableCell>{producer.name}</TableCell>
                    <TableCell>{producer.email}</TableCell>
                    <TableCell>{producer.address}</TableCell>
                    <TableCell>{producer.phone}</TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        {(() => {
                          try {
                            // Validación estricta de JSON
                            if (!producer.certifications || producer.certifications.trim() === '') {
                              return (
                                <div className="text-sm text-default-400 italic">
                                  Sin certificaciones
                                </div>
                              );
                            }

                            const certifications = JSON.parse(producer.certifications);
                            
                            // Validar que sea un array o objeto válido
                            if (Array.isArray(certifications)) {
                              if (certifications.length === 0) {
                                return (
                                  <div className="text-sm text-default-400 italic">
                                    Sin certificaciones
                                  </div>
                                );
                              }
                              return (
                                <div className="flex flex-wrap gap-1">
                                  {certifications.slice(0, 3).map((cert, index) => (
                                    <Chip key={index} color="success" variant="flat" size="sm">
                                      {String(cert)}
                                    </Chip>
                                  ))}
                                  {certifications.length > 3 && (
                                    <Chip color="warning" variant="flat" size="sm">
                                      +{certifications.length - 3} más
                                    </Chip>
                                  )}
                                </div>
                              );
                            } else if (typeof certifications === 'object' && certifications !== null) {
                              const certList = Object.values(certifications);
                              if (certList.length === 0) {
                                return (
                                  <div className="text-sm text-default-400 italic">
                                    Sin certificaciones
                                  </div>
                                );
                              }
                              return (
                                <div className="flex flex-wrap gap-1">
                                  {certList.slice(0, 3).map((cert, index) => (
                                    <Chip key={index} color="success" variant="flat" size="sm">
                                      {String(cert)}
                                    </Chip>
                                  ))}
                                  {certList.length > 3 && (
                                    <Chip color="warning" variant="flat" size="sm">
                                      +{certList.length - 3} más
                                    </Chip>
                                  )}
                                </div>
                              );
                            } else {
                              // Si es un valor primitivo válido
                              return (
                                <Chip color="success" variant="flat" size="sm">
                                  {String(certifications)}
                                </Chip>
                              );
                            }
                          } catch (e) {
                            // JSON inválido - mostrar mensaje específico
                            return (
                              <div className="text-sm text-danger-500 italic">
                                Strange JSON data
                              </div>
                            );
                          }
                        })()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          color="primary" 
                          variant="flat"
                          onPress={() => handleEdit(producer)}
                        >
                          ✏️ Editar
                        </Button>
                        <Button 
                          size="sm" 
                          color="danger" 
                          variant="flat"
                          onPress={() => handleDeleteClick(producer)}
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

      {/* Modal para crear/editar productor */}
      <Modal isOpen={isOpen} onClose={onClose} size="2xl">
        <ModalContent>
          <form onSubmit={handleSubmit}>
            <ModalHeader>
              {editingProducer ? '✏️ Editar Productor' : '➕ Nuevo Productor'}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="Wallet Address"
                  placeholder="0x..."
                  value={formData.wallet}
                  onChange={(e) => setFormData({ ...formData, wallet: e.target.value })}
                  isRequired
                  isDisabled={!!editingProducer} // No permitir editar wallet
                />
                <Input
                  label="Nombre"
                  placeholder="Nombre del productor"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  isRequired
                />
                <Input
                  label="Dirección"
                  placeholder="Dirección física del productor"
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
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-default-700 mb-2 block">
                      Certificaciones
                    </label>
                    <p className="text-xs text-default-500 mb-3">
                      Agrega certificaciones como pares clave/valor. Ejemplo: "ISO 9001" = "Certificado"
                    </p>
                    
                    {/* Lista de certificaciones existentes */}
                    {certificationsList.length > 0 && (
                      <div className="space-y-2 mb-4">
                        {certificationsList.map((cert, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-default-100 rounded-lg">
                            <div className="flex-1">
                              <span className="text-sm font-medium text-primary">{cert.key}</span>
                              <span className="text-sm text-default-500 mx-2">=</span>
                              <span className="text-sm">{cert.value}</span>
                            </div>
                            <Button
                              size="sm"
                              color="danger"
                              variant="flat"
                              onPress={() => removeCertification(index)}
                            >
                              🗑️
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Formulario para agregar nueva certificación */}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Nombre certificación"
                        value={newCertKey}
                        onChange={(e) => setNewCertKey(e.target.value)}
                        className="flex-1"
                        size="sm"
                      />
                      <span className="flex items-center text-default-500">=</span>
                      <Input
                        placeholder="Valor"
                        value={newCertValue}
                        onChange={(e) => setNewCertValue(e.target.value)}
                        className="flex-1"
                        size="sm"
                      />
                      <Button
                        size="sm"
                        color="primary"
                        variant="flat"
                        onPress={addCertification}
                        isDisabled={!newCertKey.trim() || !newCertValue.trim()}
                      >
                        ➕
                      </Button>
                    </div>
                  </div>
                </div>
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
                {editingProducer ? 'Actualizar' : 'Crear'}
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
                ¿Estás seguro de que quieres eliminar este productor?
              </p>
              {producerToDelete && (
                <div className="bg-default-100 rounded-lg p-4 mt-4">
                  <p className="font-semibold">{producerToDelete.name}</p>
                  <p className="text-sm text-default-500">{producerToDelete.email}</p>
                  <p className="text-sm text-default-500">{producerToDelete.address}</p>
                  <p className="text-sm text-default-500">{producerToDelete.phone}</p>
                  <div className="mt-2">
                    <p className="text-xs text-default-500 mb-1">Certificaciones:</p>
                    {(() => {
                      try {
                        // Validación estricta de JSON
                        if (!producerToDelete.certifications || producerToDelete.certifications.trim() === '') {
                          return (
                            <div className="text-sm text-default-400 italic">
                              Sin certificaciones
                            </div>
                          );
                        }

                        const certifications = JSON.parse(producerToDelete.certifications);
                        
                        // Validar que sea un array o objeto válido
                        if (Array.isArray(certifications)) {
                          if (certifications.length === 0) {
                            return (
                              <div className="text-sm text-default-400 italic">
                                Sin certificaciones
                              </div>
                            );
                          }
                          return (
                            <div className="flex flex-wrap gap-1">
                              {certifications.map((cert, index) => (
                                <Chip key={index} color="success" variant="flat" size="sm">
                                  {String(cert)}
                                </Chip>
                              ))}
                            </div>
                          );
                        } else if (typeof certifications === 'object' && certifications !== null) {
                          const certList = Object.values(certifications);
                          if (certList.length === 0) {
                            return (
                              <div className="text-sm text-default-400 italic">
                                Sin certificaciones
                              </div>
                            );
                          }
                          return (
                            <div className="flex flex-wrap gap-1">
                              {certList.map((cert, index) => (
                                <Chip key={index} color="success" variant="flat" size="sm">
                                  {String(cert)}
                                </Chip>
                              ))}
                            </div>
                          );
                        } else {
                          // Si es un valor primitivo válido
                          return (
                            <Chip color="success" variant="flat" size="sm">
                              {String(certifications)}
                            </Chip>
                          );
                        }
                      } catch (e) {
                        // JSON inválido - mostrar mensaje específico
                        return (
                          <div className="text-sm text-danger-500 italic">
                            Strange JSON data
                          </div>
                        );
                      }
                    })()}
                  </div>
                  <Chip color="primary" variant="flat" size="sm" className="mt-2">
                    {producerToDelete.wallet.slice(0, 8)}...{producerToDelete.wallet.slice(-6)}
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