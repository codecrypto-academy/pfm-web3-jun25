import { config } from 'dotenv';
import { initializeSystemForTests, cleanupAfterTests } from './cleanup';

// Cargar variables de entorno
config();

// Configuración global para Jest
beforeAll(async () => {
  // Configuración global antes de todos los tests
  console.log('🚀 Iniciando tests del sistema de Supply Chain...');
  
  // Inicializar sistema para tests
  await initializeSystemForTests();
  
  // Esperar un poco para que el sistema se estabilice
  await new Promise(resolve => setTimeout(resolve, 2000));
});

afterAll(async () => {
  // Limpieza global después de todos los tests
  await cleanupAfterTests();
  console.log('✅ Tests completados');
  
  // Esperar un poco para que los logs se completen
  await new Promise(resolve => setTimeout(resolve, 2000));
});

// Configuración para manejar errores no capturados
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
});

// Configuración para manejar timeouts de manera más robusta
jest.setTimeout(60000);

// Configuración para evitar errores de logging después de tests
beforeEach(async () => {
  // Limpiar cualquier operación pendiente antes de cada test
  jest.clearAllTimers();
  
  // Esperar un poco entre tests
  await new Promise(resolve => setTimeout(resolve, 500));
});

afterEach(async () => {
  // Esperar un poco después de cada test para que los logs se completen
  await new Promise(resolve => setTimeout(resolve, 500));
});

// Configuración para manejar console.log de manera más robusta
const originalConsoleLog = console.log;
const originalConsoleError = console.error;

beforeAll(() => {
  // Interceptar console.log para evitar errores de timing
  console.log = (...args) => {
    try {
      originalConsoleLog(...args);
    } catch (error) {
      // Ignorar errores de logging después de tests
    }
  };
  
  console.error = (...args) => {
    try {
      originalConsoleError(...args);
    } catch (error) {
      // Ignorar errores de logging después de tests
    }
  };
});

afterAll(() => {
  // Restaurar console.log original
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
}); 