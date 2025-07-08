"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Chip } from "@heroui/chip";
import { Select, SelectItem } from "@heroui/select";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/modal";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { useWalletContext } from "@/contexts/wallet-context";
import { useNotification } from "@/contexts/notification-context";
import { WelcomeHeader } from "@/components/welcome-header";
import { ProductsService, Product, Producer, Factory } from "./products.service";

export default function ProductsPage() {
  const { address, isConnected } = useWalletContext();
  const { showNotification } = useNotification();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { 
    isOpen: isDeleteModalOpen, 
    onOpen: onDeleteModalOpen, 
    onClose: onDeleteModalClose 
  } = useDisclosure();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [producers, setProducers] = useState<Producer[]>([]);
  const [factories, setFactories] = useState<Factory[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    productId: "",
    factoryWallet: "",
    producerWallet: "",
    name: "",
    description: "",
    quantity: "",
    unit: ""
  });

  const hasLoadedRef = useRef(false);

  // Cargar productos al montar el componente
  useEffect(() => {
    if (isConnected && address && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadProducts();
      loadProducers();
      loadFactories();
    } else if (!isConnected) {
      hasLoadedRef.current = false;
      setProducts([]);
      setProducers([]);
      setFactories([]);
    }
  }, [isConnected, address]);

  // Listener para detectar cambios de cuenta en Metamask
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        hasLoadedRef.current = false;
        setProducts([]);
        setProducers([]);
        setFactories([]);
      } else if (accounts[0] !== address) {
        hasLoadedRef.current = false;
        setProducts([]);
        setProducers([]);
        setFactories([]);
        setTimeout(() => {
          if (isConnected && accounts[0]) {
            loadProducts(accounts[0]);
            loadProducers(accounts[0]);
            loadFactories(accounts[0]);
          }
        }, 100);
      }
    };

    const handleChainChanged = () => {
      hasLoadedRef.current = false;
      setProducts([]);
      setProducers([]);
      setFactories([]);
      setTimeout(() => {
        if (isConnected && address) {
          loadProducts();
          loadProducers();
          loadFactories();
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

  const loadProducts = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    setLoading(true);
    try {
      const response = await ProductsService.getAllProducts(targetAddress);
      if (response.success && response.data) {
        try {
          const productsData = JSON.parse(response.data);
          setProducts(Array.isArray(productsData) ? productsData : []);
        } catch (e) {
          setProducts([]);
        }
      } else {
        showNotification(response.message || 'Error al cargar productos', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadProducers = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    try {
      const response = await ProductsService.getAllProducers(targetAddress);
      if (response.success && response.data) {
        try {
          const producersData = JSON.parse(response.data);
          setProducers(Array.isArray(producersData) ? producersData : []);
        } catch (e) {
          setProducers([]);
        }
      }
    } catch (error) {
      console.error('Error loading producers:', error);
    }
  };

  const loadFactories = async (customAddress?: string) => {
    const targetAddress = customAddress || address;
    if (!targetAddress) return;
    try {
      const response = await ProductsService.getAllFactories(targetAddress);
      if (response.success && response.data) {
        try {
          const factoriesData = JSON.parse(response.data);
          setFactories(Array.isArray(factoriesData) ? factoriesData : []);
        } catch (e) {
          setFactories([]);
        }
      }
    } catch (error) {
      console.error('Error loading factories:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    setLoading(true);
    try {
      let response;
      if (editingProduct) {
        response = await ProductsService.updateProduct(
          address, formData.productId, formData.name, formData.description, 
          parseFloat(formData.quantity), formData.unit
        );
      } else {
        response = await ProductsService.createProduct(
          address, formData.factoryWallet, formData.producerWallet, formData.productId,
          formData.name, formData.description, parseFloat(formData.quantity), formData.unit
        );
      }
      if (response.success) {
        showNotification(
          editingProduct ? 'Producto actualizado correctamente' : 'Producto creado correctamente',
          'success'
        );
        onClose();
        resetForm();
        loadProducts();
      } else {
        showNotification(response.message || 'Error en la operación', 'error');
      }
    } catch (error) {
      showNotification('Error de conexión', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      productId: product.productId,
      factoryWallet: product.factoryWallet,
      producerWallet: product.producerWallet,
      name: product.name,
      description: product.description,
      quantity: product.quantity.toString(),
      unit: product.unit
    });
    onOpen();
  };

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    onDeleteModalOpen();
  };

  const handleDeleteConfirm = async () => {
    if (!address || !productToDelete) return;
    setLoading(true);
    try {
      const response = await ProductsService.deleteProduct(productToDelete.productId, address);
      if (response.success) {
        showNotification('Producto eliminado correctamente', 'success');
        loadProducts();
        onDeleteModalClose();
        setProductToDelete(null);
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
    setProductToDelete(null);
  };

  const resetForm = () => {
    setFormData({ 
      productId: "", 
      factoryWallet: "", 
      producerWallet: "", 
      name: "", 
      description: "", 
      quantity: "", 
      unit: "" 
    });
    setEditingProduct(null);
  };

  const handleOpenForm = () => {
    resetForm();
    onOpen();
  };

  const handleRefresh = () => {
    hasLoadedRef.current = false;
    loadProducts();
    loadProducers();
    loadFactories();
  };

  const getProducerName = (wallet: string) => {
    const producer = producers.find(p => p.wallet === wallet);
    return producer ? producer.name : wallet.slice(0, 8) + '...' + wallet.slice(-6);
  };

  const getFactoryName = (wallet: string) => {
    const factory = factories.find(f => f.wallet === wallet);
    return factory ? factory.name : wallet.slice(0, 8) + '...' + wallet.slice(-6);
  };

  const getFactoryDisplayText = (wallet: string) => {
    const factory = factories.find(f => f.wallet === wallet);
    return factory ? `${factory.name} (${factory.wallet.slice(0, 8)}...${factory.wallet.slice(-6)})` : '';
  };

  const getProducerDisplayText = (wallet: string) => {
    const producer = producers.find(p => p.wallet === wallet);
    return producer ? `${producer.name} (${producer.wallet.slice(0, 8)}...${producer.wallet.slice(-6)})` : '';
  };

  if (!isConnected) {
    return <WelcomeHeader />;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          📦 Gestión de Productos
        </h1>
        <p className="text-lg text-default-600 max-w-2xl mx-auto">
          Gestiona los productos del sistema de trazabilidad.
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
          ➕ Agregar Producto
        </Button>
      </div>
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">📦 Lista de Productos</h2>
        </CardHeader>
        <CardBody>
          {loading ? (
            <div className="text-center py-8">
              <p>Cargando productos...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-default-500">No hay productos registrados</p>
            </div>
          ) : (
            <Table aria-label="Tabla de productos">
              <TableHeader>
                <TableColumn>ID PRODUCTO</TableColumn>
                <TableColumn>NOMBRE</TableColumn>
                <TableColumn>DESCRIPCIÓN</TableColumn>
                <TableColumn>FÁBRICA</TableColumn>
                <TableColumn>PRODUCTOR</TableColumn>
                <TableColumn>CANTIDAD</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.productId}>
                    <TableCell>
                      <Chip color="primary" variant="flat" size="sm">
                        {product.productId}
                      </Chip>
                    </TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>
                      <div className="max-w-xs truncate">
                        {product.description}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Chip color="success" variant="flat" size="sm">
                        {getFactoryName(product.factoryWallet)}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Chip color="warning" variant="flat" size="sm">
                        {getProducerName(product.producerWallet)}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{product.quantity} {product.unit}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          color="primary" 
                          variant="flat"
                          onPress={() => handleEdit(product)}
                        >
                          ✏️ Editar
                        </Button>
                        <Button 
                          size="sm" 
                          color="danger" 
                          variant="flat"
                          onPress={() => handleDeleteClick(product)}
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
              {editingProduct ? '✏️ Editar Producto' : '➕ Nuevo Producto'}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="ID del Producto"
                  placeholder="PROD-001"
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  isRequired
                  isDisabled={!!editingProduct}
                />
                <Input
                  label="Nombre"
                  placeholder="Nombre del producto"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  isRequired
                />
                <Input
                  label="Descripción"
                  placeholder="Descripción del producto"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  isRequired
                />
                {!editingProduct && (
                  <>
                    <Select
                      label="Fábrica"
                      placeholder="Selecciona una fábrica"
                      selectedKeys={formData.factoryWallet ? [formData.factoryWallet] : []}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as string;
                        setFormData({ ...formData, factoryWallet: selectedKey });
                      }}
                      isRequired
                    >
                      {factories.map((factory) => (
                        <SelectItem key={factory.wallet} textValue={`${factory.name} (${factory.wallet.slice(0, 8)}...${factory.wallet.slice(-6)})`}>
                          {factory.name} ({factory.wallet.slice(0, 8)}...{factory.wallet.slice(-6)})
                        </SelectItem>
                      ))}
                    </Select>
                    <Select
                      label="Productor"
                      placeholder="Selecciona un productor"
                      selectedKeys={formData.producerWallet ? [formData.producerWallet] : []}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as string;
                        setFormData({ ...formData, producerWallet: selectedKey });
                      }}
                      isRequired
                    >
                      {producers.map((producer) => (
                        <SelectItem key={producer.wallet} textValue={`${producer.name} (${producer.wallet.slice(0, 8)}...${producer.wallet.slice(-6)})`}>
                          {producer.name} ({producer.wallet.slice(0, 8)}...{producer.wallet.slice(-6)})
                        </SelectItem>
                      ))}
                    </Select>
                  </>
                )}
                <div className="flex gap-4">
                  <Input
                    label="Cantidad"
                    placeholder="100"
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    isRequired
                    className="flex-1"
                  />
                  <Select
                    label="Unidad"
                    placeholder="Selecciona unidad"
                    selectedKeys={formData.unit ? [formData.unit] : []}
                    onSelectionChange={(keys) => {
                      const selectedKey = Array.from(keys)[0] as string;
                      setFormData({ ...formData, unit: selectedKey });
                    }}
                    isRequired
                    className="flex-1"
                  >
                    <SelectItem key="kg" textValue="Kilogramos (kg)">Kilogramos (kg)</SelectItem>
                    <SelectItem key="g" textValue="Gramos (g)">Gramos (g)</SelectItem>
                    <SelectItem key="l" textValue="Litros (l)">Litros (l)</SelectItem>
                    <SelectItem key="ml" textValue="Mililitros (ml)">Mililitros (ml)</SelectItem>
                    <SelectItem key="pcs" textValue="Piezas (pcs)">Piezas (pcs)</SelectItem>
                    <SelectItem key="boxes" textValue="Cajas (boxes)">Cajas (boxes)</SelectItem>
                  </Select>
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
                {editingProduct ? 'Actualizar' : 'Crear'}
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
                ¿Estás seguro de que quieres eliminar este producto?
              </p>
              {productToDelete && (
                <div className="bg-default-100 rounded-lg p-4 mt-4">
                  <p className="font-semibold">{productToDelete.name}</p>
                  <p className="text-sm text-default-500">{productToDelete.description}</p>
                  <p className="text-sm text-default-500">
                    Cantidad: {productToDelete.quantity} {productToDelete.unit}
                  </p>
                  <div className="mt-2 space-y-1">
                    <Chip color="success" variant="flat" size="sm">
                      Fábrica: {getFactoryName(productToDelete.factoryWallet)}
                    </Chip>
                    <Chip color="warning" variant="flat" size="sm">
                      Productor: {getProducerName(productToDelete.producerWallet)}
                    </Chip>
                  </div>
                  <Chip color="primary" variant="flat" size="sm" className="mt-2">
                    ID: {productToDelete.productId}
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