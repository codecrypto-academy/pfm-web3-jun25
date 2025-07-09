const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5551/supply-chain';

export interface TransferToFactory {
  signer: string;
  producerWallet: string;
  factoryWallet: string;
  quantity: number;
  unit: string;
  creationDate: string;
  updatedAt: string;
}

export interface TransferToFactoryResponse {
  success: boolean;
  message: string;
  data?: string;
  error?: string;
}

export class TransfersToFactoryService {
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

  // Inicializar el ledger de transfers to factory
  static async initTransferToFactoryLedger(walletAddress: string): Promise<TransferToFactoryResponse> {
    try {
      const message = "InitLedger";
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/init-transfer-to-factory`, {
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

  // Crear un nuevo transfer to factory
  static async createTransferToFactory(
    walletAddress: string,
    producerWallet: string,
    factoryWallet: string,
    quantity: number,
    unit: string = "kg"
  ): Promise<TransferToFactoryResponse> {
    try {
      const message = `createTransfer:${producerWallet}:${factoryWallet}:${quantity}:${unit}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/create-transfer`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          producerWallet, 
          factoryWallet, 
          quantity, 
          unit
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al crear transfer to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener transfers por productor y fábrica
  static async getTransfersByProducerAndFactory(
    walletAddress: string,
    producerWallet: string,
    factoryWallet: string
  ): Promise<TransferToFactoryResponse> {
    try {
      const message = `getTransfersByProducerAndFactory:${producerWallet}:${factoryWallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/get-transfer-by-producer-factory`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          producerWallet, 
          factoryWallet 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener transfers to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener transfers por productor
  static async getTransfersByProducer(
    walletAddress: string,
    producerWallet: string
  ): Promise<TransferToFactoryResponse> {
    try {
      const message = `getTransfersByProducer:${producerWallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/get-transfers-by-producer`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          producerWallet 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener transfers to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener transfers por fábrica
  static async getTransfersByFactory(
    walletAddress: string,
    factoryWallet: string
  ): Promise<TransferToFactoryResponse> {
    try {
      const message = `getTransfersByFactory:${factoryWallet}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/get-transfers-by-factory`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          factoryWallet 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener transfers to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Obtener todos los transfers to factory
  static async getAllTransfersToFactory(walletAddress: string): Promise<TransferToFactoryResponse> {
    try {
      const message = "getAllTransfers";
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/get-all-transfers`, {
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
        message: 'Error al obtener transfers to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Actualizar un transfer to factory
  static async updateTransferToFactory(
    walletAddress: string,
    producerWallet: string,
    factoryWallet: string,
    timestamp: string,
    quantity: number,
    unit: string = "kg"
  ): Promise<TransferToFactoryResponse> {
    try {
      const message = `updateTransfer:${producerWallet}:${factoryWallet}:${timestamp}:${quantity}:${unit}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/update-transfer`, {
        method: 'PUT',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          producerWallet, 
          factoryWallet, 
          timestamp, 
          quantity, 
          unit 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al actualizar transfer to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // Eliminar un transfer to factory
  static async deleteTransferToFactory(
    walletAddress: string,
    producerWallet: string,
    factoryWallet: string,
    timestamp: string
  ): Promise<TransferToFactoryResponse> {
    try {
      const message = `deleteTransfer:${producerWallet}:${factoryWallet}:${timestamp}`;
      const signature = await this.signMessage(message, walletAddress);
      
      const response = await fetch(`${API_BASE_URL}/transfer-to-factory/delete-transfer`, {
        method: 'DELETE',
        headers: await this.getAuthHeaders(),
        body: JSON.stringify({ 
          signer: walletAddress, 
          message, 
          signature, 
          producerWallet, 
          factoryWallet, 
          timestamp 
        }),
      });
      return await response.json();
    } catch (error) {
      return {
        success: false,
        message: 'Error al eliminar transfer to factory',
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }
} 