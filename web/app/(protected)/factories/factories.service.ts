export interface Factory {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

export class FactoriesService {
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

  static async createFactory(
    signer: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Create factory: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/factory/create-factory`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          wallet,
          name,
          address,
          phone,
          email,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating factory:', error);
      return {
        success: false,
        message: 'Error de conexión al crear la fábrica',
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

  static async getFactory(signer: string, wallet: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get factory: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/factory/get-factory`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          wallet,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error getting factory:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener la fábrica',
      };
    }
  }

  static async updateFactory(
    signer: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Update factory: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/factory/update-factory`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          wallet,
          name,
          address,
          phone,
          email,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error updating factory:', error);
      return {
        success: false,
        message: 'Error de conexión al actualizar la fábrica',
      };
    }
  }

  static async deleteFactory(wallet: string, signer: string): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Delete factory: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/factory/delete-factory`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer,
          message,
          signature,
          wallet,
        }),
      });

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error deleting factory:', error);
      return {
        success: false,
        message: 'Error de conexión al eliminar la fábrica',
      };
    }
  }
} 