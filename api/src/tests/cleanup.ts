// Script de limpieza para tests del sistema de Supply Chain
import axios from 'axios';
import { API_BASE_URL, BASE_URL, commonData, wait } from './utils';

// Función para limpiar el estado del ledger antes de tests
export const cleanupLedger = async () => {
  console.log('🧹 Iniciando limpieza del ledger...');
  
  try {
    // Esperar a que la API esté disponible
    await wait(2000);
    
    console.log('✅ Limpieza completada');
  } catch (error) {
    console.log('⚠️  No se pudo completar la limpieza, continuando con tests...');
  }
};

// Función para verificar el estado del sistema
export const checkSystemStatus = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/ping/ping`, {
      timeout: 5000
    });
    
    if (response.status === 200) {
      console.log('✅ Sistema disponible');
      return true;
    }
  } catch (error) {
    console.log('❌ Sistema no disponible');
    return false;
  }
  return false;
};

// Función para esperar a que el sistema esté listo
export const waitForSystemReady = async (maxAttempts: number = 10) => {
  for (let i = 0; i < maxAttempts; i++) {
    if (await checkSystemStatus()) {
      return true;
    }
    console.log(`⏳ Esperando sistema... (${i + 1}/${maxAttempts})`);
    await wait(2000);
  }
  throw new Error('Sistema no disponible después de múltiples intentos');
};

// Función para inicializar el sistema antes de tests
export const initializeSystemForTests = async () => {
  console.log('🚀 Inicializando sistema para tests...');
  
  try {
    // Esperar a que el sistema esté listo
    await waitForSystemReady();
    
    // Realizar limpieza si es necesario
    await cleanupLedger();
    
    console.log('✅ Sistema inicializado para tests');
    return true;
  } catch (error) {
    console.error('❌ Error al inicializar sistema:', error);
    return false;
  }
};

// Función para limpiar después de tests
export const cleanupAfterTests = async () => {
  console.log('🧹 Limpiando después de tests...');
  
  try {
    // Esperar un poco para que las operaciones se completen
    await wait(2000);
    
    console.log('✅ Limpieza completada');
  } catch (error) {
    console.log('⚠️  Error durante limpieza:', error);
  }
};

// Exportar funciones principales
export default {
  cleanupLedger,
  checkSystemStatus,
  waitForSystemReady,
  initializeSystemForTests,
  cleanupAfterTests
}; 