const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5551/supply-chain';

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

export interface ProducerResponse {
  success: boolean;
  message: string;
  data?: string;
  error?: string;
}

export class ProducersService {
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

  // Inicializar el ledger de productores
  static async initProducerLedger(walletAddress: string): Promise<ProducerResponse> {
    try {
      const message = "InitLedger";
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/producer/init-producer`, {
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

  // Crear un nuevo productor
  static async createProducer(
    walletAddress: string,
    wallet: string, 
    name: string, 
    address: string,
    phone: string,
    email: string,
    certifications: string
  ): Promise<ProducerResponse> {
    try {
      const message = `createProducer:${wallet}:${name}:${address}:${phone}:${email}:${certifications}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/producer/create-producer`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          wallet, 
          name, 
          address,
          phone,
          email,
          certifications
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al crear productor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener un productor por wallet
  static async getProducer(wallet: string, walletAddress: string): Promise<ProducerResponse> {
    try {
      const message = `getProducer:${wallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/producer/get-producer`, {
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
        message: 'Error al obtener productor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener todos los productores
  static async getAllProducers(walletAddress: string): Promise<ProducerResponse> {
    try {
      const message = "getAllProducers";
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/producer/get-all-producers`, {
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
        message: 'Error al obtener productores',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Actualizar un productor
  static async updateProducer(
    walletAddress: string,
    wallet: string, 
    name: string, 
    address: string,
    phone: string,
    email: string,
    certifications: string
  ): Promise<ProducerResponse> {
    try {
      const message = `updateProducer:${wallet}:${name}:${address}:${phone}:${email}:${certifications}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/producer/update-producer`, {
        method: 'PUT',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          wallet, 
          name, 
          address,
          phone,
          email,
          certifications
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al actualizar productor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Eliminar un productor
  static async deleteProducer(wallet: string, walletAddress: string): Promise<ProducerResponse> {
    try {
      const message = `deleteProducer:${wallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/producer/producer`, {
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
        message: 'Error al eliminar productor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }
} 