import { config } from 'dotenv';

// Cargar variables de entorno
config();

// Configuración global para Jest
beforeAll(() => {
  // Configuración global antes de todos los tests
  console.log('🚀 Iniciando tests del sistema de Supply Chain...');
});

afterAll(() => {
  // Limpieza global después de todos los tests
  console.log('✅ Tests completados');
});

// Configuración para manejar errores no capturados
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
}); 