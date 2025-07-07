// Tipos para los tests del sistema de Supply Chain

export interface TestData {
  signer: string;
  message: string;
  signature: string;
}

export interface AdminData extends TestData {
  wallet: string;
  name: string;
  email: string;
}

export interface ProducerData extends TestData {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  certifications: string;
}

export interface FactoryData extends TestData {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface TransferData extends TestData {
  producerWallet: string;
  factoryWallet: string;
  quantity: number;
  unit: string;
}

export interface ProductData extends TestData {
  factoryWallet: string;
  producerWallet: string;
  productId: string;
  name: string;
  description: string;
  quantity: number;
  unit: string;
}

export interface DistributorData extends TestData {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface TransferToDistributorData extends TestData {
  factoryWallet: string;
  distributorWallet: string;
  productId: string;
  quantity: number;
  unit: string;
}

export interface RetailerData extends TestData {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface TransferToRetailerData extends TestData {
  distributorWallet: string;
  retailerWallet: string;
  productId: string;
  quantity: number;
  unit: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

export interface TestResult {
  testName: string;
  success: boolean;
  message: string;
  data?: any;
  error?: string;
  duration?: number;
} 