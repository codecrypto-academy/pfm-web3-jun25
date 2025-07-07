// Administrators: "admin:"
export interface Administrator {
  signer: string;
  wallet: string;
  name: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

// Producers: "producer:"
export interface Producer {
  signer: string;
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  certifications: string;
  creationDate: string;
  updatedAt: string;
}

// Factories: "factory:"
export interface Factory {
  signer: string;
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

// Transfers from Producers to Factory: "trFactory:"
export interface TransferToFactory {
  signer: string;
  producerWallet: string;
  factoryWallet: string;
  quantity: number;
  unit: string;
  creationDate: string;
  updatedAt: string;
}

// Products created by Factory: "product:"
export interface Product {
  signer: string;
  factoryWallet: string;
  producerWallet: string;
  productId: string;
  name: string;
  description: string;
  quantity: number;
  unit: string;
  creationDate: string;
  updatedAt: string;
}

// Distributors: "distributor:"
export interface Distributor {
  signer: string;
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

// Transfers from Factory to Distributor: "trDistributor:"
export interface TransferToDistributor {
  signer: string;
  factoryWallet: string;
  distributorWallet: string;
  productId: string;
  quantity: number;
  unit: string;
  creationDate: string;
  updatedAt: string;
}

// Retailers: "retailer:"
export interface Retailer {
  signer: string;
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

// Transfers from Distributor to Retailer: "trRetailer:"
export interface TransferToRetailer {
  signer: string;
  distributorWallet: string;
  retailerWallet: string;
  productId: string;
  quantity: number;
  unit: string;
  creationDate: string;
  updatedAt: string;
}
