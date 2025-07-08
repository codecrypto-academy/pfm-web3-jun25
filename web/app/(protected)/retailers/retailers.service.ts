export interface Retailer {
  wallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  creationDate: string;
  updatedAt: string;
}

export class RetailersService {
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

  static async createRetailer(
    signer: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Create retailer: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/retailer/create-retailer`, {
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
      console.error('Error creating retailer:', error);
      return {
        success: false,
        message: 'Error de conexión al crear el minorista',
      };
    }
  }

  static async getAllRetailers(signer: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get all retailers`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/retailer/get-all-retailers`, {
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
      console.error('Error getting retailers:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener los minoristas',
      };
    }
  }

  static async getRetailer(signer: string, wallet: string): Promise<{ success: boolean; message: string; data?: string }> {
    try {
      const message = `Get retailer: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/retailer/get-retailer`, {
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
      console.error('Error getting retailer:', error);
      return {
        success: false,
        message: 'Error de conexión al obtener el minorista',
      };
    }
  }

  static async updateRetailer(
    signer: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string
  ): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Update retailer: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/retailer/update-retailer`, {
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
      console.error('Error updating retailer:', error);
      return {
        success: false,
        message: 'Error de conexión al actualizar el minorista',
      };
    }
  }

  static async deleteRetailer(wallet: string, signer: string): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      const message = `Delete retailer: ${wallet}`;
      const signature = await this.signMessage(message, signer);

      const response = await fetch(`${this.API_BASE_URL}/retailer/delete-retailer`, {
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
      console.error('Error deleting retailer:', error);
      return {
        success: false,
        message: 'Error de conexión al eliminar el minorista',
      };
    }
  }
} 