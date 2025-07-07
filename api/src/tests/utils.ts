import { TestData, AdminData, ProducerData, FactoryData, TransferData, ProductData, DistributorData, TransferToDistributorData, RetailerData, TransferToRetailerData } from './types';

// Datos comunes para las firmas
export const COMMON_SIGNER = "0x23997E1562faB0815C9Bb15f06D48fD7079273D0";
export const COMMON_MESSAGE = "This is a mock signature for API testing";
export const COMMON_SIGNATURE = "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b";

// Datos de prueba para cada entidad
export const TEST_DATA = {
  // Administradores
  admin1: {
    wallet: "0x1Be31A94361a391bBaFB2a4CCd704F57dc04d4bb",
    name: "Administrador Test 1",
    email: "admin1@test.com"
  },
  admin2: {
    wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D3",
    name: "Administrador Test 2",
    email: "admin2@test.com"
  },

  // Productores
  producer1: {
    wallet: "0x4567890123456789012345678901234567890123",
    name: "Productor Test 1",
    address: "Dirección Test 1",
    phone: "1234567890",
    email: "productor1@test.com",
    certifications: "{\"Certificación 1\":\"Valor 1\",\"Certificación 2\":\"Valor 2\"}"
  },
  producer2: {
    wallet: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    name: "Productor Test 2",
    address: "Dirección Test 2",
    phone: "0987654321",
    email: "productor2@test.com",
    certifications: "{\"Certificación 3\":\"Valor 3\",\"Certificación 4\":\"Valor 4\"}"
  },

  // Fábricas
  factory1: {
    wallet: "0x6789012345678901234567890123456789012345",
    name: "Fábrica Test 1",
    address: "Dirección Fábrica 1",
    phone: "1111111111",
    email: "fabrica1@test.com"
  },
  factory2: {
    wallet: "0x4567890123456789012345678901234567890123",
    name: "Fábrica Test 2",
    address: "Dirección Fábrica 2",
    phone: "2222222222",
    email: "fabrica2@test.com"
  },

  // Productos
  product1: {
    productId: "PROD-001",
    name: "Producto Test 1",
    description: "Descripción del producto de prueba 1",
    quantity: 100,
    unit: "kg"
  },
  product2: {
    productId: "PROD-002",
    name: "Producto Test 2",
    description: "Descripción del producto de prueba 2",
    quantity: 200,
    unit: "kg"
  },

  // Distribuidores
  distributor1: {
    wallet: "0x7890123456789012345678901234567890123456",
    name: "Distribuidora Test 1",
    address: "Calle Test 1, Ciudad Test",
    phone: "+1-555-0101",
    email: "distribuidora1@test.com"
  },
  distributor2: {
    wallet: "0x8901234567890123456789012345678901234567",
    name: "Distribuidora Test 2",
    address: "Calle Test 2, Ciudad Test",
    phone: "+1-555-0102",
    email: "distribuidora2@test.com"
  },

  // Minoristas
  retailer1: {
    wallet: "0x1234567890123456789012345678901234567890",
    name: "Minorista Test 1",
    address: "Plaza Test 1, Ciudad Test",
    phone: "+1-555-0201",
    email: "minorista1@test.com"
  },
  retailer2: {
    wallet: "0x2345678901234567890123456789012345678901",
    name: "Minorista Test 2",
    address: "Plaza Test 2, Ciudad Test",
    phone: "+1-555-0202",
    email: "minorista2@test.com"
  }
};

// Función para crear datos de prueba con firmas
export function createTestData<T extends TestData>(baseData: Partial<T>): T {
  return {
    signer: COMMON_SIGNER,
    message: COMMON_MESSAGE,
    signature: COMMON_SIGNATURE,
    ...baseData
  } as T;
}

// Función para crear datos de administrador
export function createAdminData(wallet: string, name: string, email: string): AdminData {
  return createTestData<AdminData>({
    wallet,
    name,
    email
  });
}

// Función para crear datos de productor
export function createProducerData(
  wallet: string,
  name: string,
  address: string,
  phone: string,
  email: string,
  certifications: string
): ProducerData {
  return createTestData<ProducerData>({
    wallet,
    name,
    address,
    phone,
    email,
    certifications
  });
}

// Función para crear datos de fábrica
export function createFactoryData(
  wallet: string,
  name: string,
  address: string,
  phone: string,
  email: string
): FactoryData {
  return createTestData<FactoryData>({
    wallet,
    name,
    address,
    phone,
    email
  });
}

// Función para crear datos de transferencia
export function createTransferData(
  producerWallet: string,
  factoryWallet: string,
  quantity: number,
  unit: string
): TransferData {
  return createTestData<TransferData>({
    producerWallet,
    factoryWallet,
    quantity,
    unit
  });
}

// Función para crear datos de producto
export function createProductData(
  factoryWallet: string,
  producerWallet: string,
  productId: string,
  name: string,
  description: string,
  quantity: number,
  unit: string
): ProductData {
  return createTestData<ProductData>({
    factoryWallet,
    producerWallet,
    productId,
    name,
    description,
    quantity,
    unit
  });
}

// Función para crear datos de distribuidor
export function createDistributorData(
  wallet: string,
  name: string,
  address: string,
  phone: string,
  email: string
): DistributorData {
  return createTestData<DistributorData>({
    wallet,
    name,
    address,
    phone,
    email
  });
}

// Función para crear datos de transferencia a distribuidor
export function createTransferToDistributorData(
  factoryWallet: string,
  distributorWallet: string,
  productId: string,
  quantity: number,
  unit: string
): TransferToDistributorData {
  return createTestData<TransferToDistributorData>({
    factoryWallet,
    distributorWallet,
    productId,
    quantity,
    unit
  });
}

// Función para crear datos de minorista
export function createRetailerData(
  wallet: string,
  name: string,
  address: string,
  phone: string,
  email: string
): RetailerData {
  return createTestData<RetailerData>({
    wallet,
    name,
    address,
    phone,
    email
  });
}

// Función para crear datos de transferencia a minorista
export function createTransferToRetailerData(
  distributorWallet: string,
  retailerWallet: string,
  productId: string,
  quantity: number,
  unit: string
): TransferToRetailerData {
  return createTestData<TransferToRetailerData>({
    distributorWallet,
    retailerWallet,
    productId,
    quantity,
    unit
  });
}

// Función para generar timestamp actual
export function getCurrentTimestamp(): string {
  return Math.floor(Date.now() / 1000).toString();
}

// Función para generar ID único
export function generateUniqueId(): string {
  return `TEST-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Función para validar respuesta de API
export function validateApiResponse(response: any): boolean {
  return response && 
         (response.success === true || response.success === false) &&
         typeof response.message === 'string';
}

// Función para formatear mensaje de error
export function formatErrorMessage(testName: string, error: any): string {
  if (typeof error === 'string') {
    return `❌ ${testName}: ${error}`;
  }
  
  if (error && error.message) {
    return `❌ ${testName}: ${error.message}`;
  }
  
  if (error && error.response && error.response.body) {
    return `❌ ${testName}: ${JSON.stringify(error.response.body)}`;
  }
  
  return `❌ ${testName}: Error desconocido`;
}

// Función para formatear mensaje de éxito
export function formatSuccessMessage(testName: string, data?: any): string {
  if (data) {
    return `✅ ${testName}: ${JSON.stringify(data)}`;
  }
  return `✅ ${testName}: Operación exitosa`;
} 