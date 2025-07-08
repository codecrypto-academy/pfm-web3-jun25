export interface Product {
  productId: string;
  factoryWallet: string;
  producerWallet: string;
  name: string;
  description: string;
  quantity: number;
  unit: string;
  creationDate: string;
  updatedAt: string;
}

export interface Producer {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  certifications: string;
  creationDate: string;
  updatedAt: string;
}

export interface Factory {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

export class ProductsService {
  private static readonly API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5551/supply-chain';

  private static async signMessage(message: string, walletAddress: string): Promise<string> {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('Metamask no está disponible');
    }

    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const account = accounts[0];
      
      if (account.toLowerCase() !== walletAddress.toLowerCase()) {
        throw new Error('La cuenta conectada no coincide con la dirección proporcionada');
      }

      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [message, account],
      });

      return signature;
    } catch (error) {
      console.error('Error al firmar mensaje:', error);
      throw new Error('Error al firmar el mensaje con Metamask');
    }
  }

  static async createProduct(
    signer: string,
    factoryWallet: string,
    producerWallet: string,
    productId: string,
    name: string,
    description: string,
    quantity: number,
    unit: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Create product: ${productId}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/product/create-product`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          factoryWallet,
          producerWallet,
          productId,
          name,
          description,
          quantity,
          unit,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating product:', error);
      return {
        success: false,
        message: 'Error de conexión al crear el producto',
      };
    }
  }

  static async getAllProducts(signer: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get all products`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/product/get-all-products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error getting products:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener los productos',
      };
    }
  }

  static async getProduct(signer: string, productId: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get product: ${productId}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/product/get-product`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          productId,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error getting product:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener el producto',
      };
    }
  }

  static async updateProduct(
    signer: string,
    productId: string,
    name: string,
    description: string,
    quantity: number,
    unit: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Update product: ${productId}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/product/update-product`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          productId,
          name,
          description,
          quantity,
          unit,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error updating product:', error);
      return {
        success: false,
        message: 'Error de conexión al actualizar el producto',
      };
    }
  }

  static async deleteProduct(productId: string, signer: string): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Delete product: ${productId}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/product/delete-product`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          productId,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error deleting product:', error);
      return {
        success: false,
        message: 'Error de conexión al eliminar el producto',
      };
    }
  }

  // Métodos para obtener productores y fábricas para los selectores
  static async getAllProducers(signer: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get all producers`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/producer/get-all-producers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error getting producers:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener los productores',
      };
    }
  }

  static async getAllFactories(signer: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get all factories`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/factory/get-all-factories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error getting factories:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener las fábricas',
      };
    }
  }
} 