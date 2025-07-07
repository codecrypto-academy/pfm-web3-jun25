// import { PingContract } from './contracts/PingContract';
import { AdminContract } from './contracts/AdminContract';
import { ProducerContract } from './contracts/ProducerContract';
import { FactoryContract } from './contracts/FactoryContract';
import { TransferToFactoryContract } from './contracts/TransferToFactoryContract';
import { validateConfig } from './config/environment';

// Validar configuración al cargar el módulo
try {
  validateConfig();
  console.log('✅ Configuración validada correctamente');
} catch (error) {
  console.error('❌ Error en la configuración:', error);
  process.exit(1);
}

export const contracts: any[] = [AdminContract, ProducerContract, FactoryContract, TransferToFactoryContract];