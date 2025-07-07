import * as dotenv from 'dotenv';

// Cargar variables de entorno desde archivo .env
dotenv.config();

export const config = {
  SUPER_MASTER_SIGNER: process.env.SUPER_MASTER_SIGNER || "",
  NODE_ENV: process.env.NODE_ENV || 'development',
  CHAINCODE_SERVER_ADDRESS: process.env.CHAINCODE_SERVER_ADDRESS || '0.0.0.0:7052',
  CHAINCODE_ID: process.env.CHAINCODE_ID || 'pfm_chaincode:1.0'
};

// Validar que las variables críticas estén definidas
export const validateConfig = (): void => {
  if (!config.SUPER_MASTER_SIGNER || config.SUPER_MASTER_SIGNER === "") {
    throw new Error('SUPER_MASTER_SIGNER no está definida en las variables de entorno');
  }
  
  // Validar que la dirección sea una dirección Ethereum válida
  if (!/^0x[a-fA-F0-9]{40}$/.test(config.SUPER_MASTER_SIGNER)) {
    throw new Error('SUPER_MASTER_SIGNER debe ser una dirección Ethereum válida');
  }
}; 