export interface Distributor {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

export class DistributorsService {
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

  static async createDistributor(
    signer: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Create distributor: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/distributor/create-distributor`, {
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
      console.error('Error creating distributor:', error);
      return {
        success: false,
        message: 'Error de conexión al crear el distribuidor',
      };
    }
  }

  static async getAllDistributors(signer: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get all distributors`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/distributor/get-all-distributors`, {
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
      console.error('Error getting distributors:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener los distribuidores',
      };
    }
  }

  static async getDistributor(signer: string, wallet: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get distributor: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/distributor/get-distributor`, {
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
      console.error('Error getting distributor:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener el distribuidor',
      };
    }
  }

  static async updateDistributor(
    signer: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Update distributor: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/distributor/update-distributor`, {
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
      console.error('Error updating distributor:', error);
      return {
        success: false,
        message: 'Error de conexión al actualizar el distribuidor',
      };
    }
  }

  static async deleteDistributor(wallet: string, signer: string): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Delete distributor: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/distributor/delete-distributor`, {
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
      console.error('Error deleting distributor:', error);
      return {
        success: false,
        message: 'Error de conexión al eliminar el distribuidor',
      };
    }
  }
} 