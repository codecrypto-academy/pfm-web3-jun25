const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5551/supply-chain';

export interface Admin {
  wallet: string;
  name: string;
  email: string;
}

export interface AdminResponse {
  success: boolean;
  message: string;
  data?: string;
  error?: string;
}

export class AdminsService {
  private static async getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
    };
  }

  // Función para firmar mensajes con Metamask
  private static async signMessage(message: string, walletAddress: string): Promise<string> {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const account = accounts[0];
        
        if (account.toLowerCase() !== walletAddress.toLowerCase()) {
          throw new Error('La wallet conectada no coincide con la dirección proporcionada');
        }

        const signature = await window.ethereum.request({
          method: 'personal_sign',
          params: [message, account]
        });

        return signature;
      } catch (error) {
        throw new Error(`Error al firmar mensaje: ${error instanceof Error ? error.message : 'Error desconocido'}`);
      }
    } else {
      throw new Error('Metamask no está disponible');
    }
  }

  // Inicializar el ledger de administradores
  static async initAdminLedger(walletAddress: string): Promise<AdminResponse> {
    try {
      const message = "InitLedger";
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/admin/init-admin`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al inicializar ledger',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Crear un nuevo administrador
  static async createAdmin(
    walletAddress: string,
    wallet: string, 
    name: string, 
    email: string
  ): Promise<AdminResponse> {
    try {
      const message = `createAdmin:${wallet}:${name}:${email}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/admin/create-admin`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          wallet, 
          name, 
          email 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al crear administrador',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener un administrador por wallet
  static async getAdmin(wallet: string, walletAddress: string): Promise<AdminResponse> {
    try {
      const message = `getAdmin:${wallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/admin/get-admin`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          wallet, 
          signer: walletAddress, 
          message, 
          signature 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener administrador',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener todos los administradores
  static async getAllAdmins(walletAddress: string): Promise<AdminResponse> {
    try {
      const message = "getAllAdmins";
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/admin/get-all-admins`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener administradores',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Actualizar un administrador
  static async updateAdmin(
    walletAddress: string,
    wallet: string, 
    name: string, 
    email: string
  ): Promise<AdminResponse> {
    try {
      const message = `updateAdmin:${wallet}:${name}:${email}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/admin/update-admin`, {
        method: 'PUT',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          wallet, 
          name, 
          email 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al actualizar administrador',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Eliminar un administrador
  static async deleteAdmin(wallet: string, walletAddress: string): Promise<AdminResponse> {
    try {
      const message = `deleteAdmin:${wallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/admin/admin`, {
        method: 'DELETE',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          wallet, 
          signer: walletAddress, 
          message, 
          signature 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al eliminar administrador',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }
} 