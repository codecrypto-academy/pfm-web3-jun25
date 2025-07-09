// Utilidades para tests del sistema de Supply Chain
import axios from 'axios';

// Configuración de la API
export const API_BASE_URL = 'http://localhost:5551';
export const BASE_URL = '/supply-chain';

// Datos comunes para todas las operaciones
export const commonData = {
  signer: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
  message: "This is a mock signature for API testing",
  signature: "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
};

// Función para formatear mensajes de éxito
export const formatSuccessMessage = (operation: string, data: any) => {
  return `✅ ${operation}: ${JSON.stringify(data, null, 2)}`;
};

// Función para formatear mensajes de error
export const formatErrorMessage = (operation: string, error: any) => {
  const errorMessage = error.response?.data?.error || error.message || 'Error desconocido';
  return `❌ ${operation}: ${errorMessage}`;
};

// Función para manejar errores de entidades duplicadas
export const handleDuplicateError = (operation: string, error: any) => {
  const errorMessage = error.response?.data?.error || error.message;
  if (errorMessage && errorMessage.includes('ya existe')) {
    console.log(`ℹ️  ${operation}: La entidad ya existe (esto es normal en tests repetidos)`);
    return true; // Considerar como éxito si ya existe
  }
  return false;
};

// Función para esperar un tiempo específico
export const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Función para hacer requests con retry
export const makeRequestWithRetry = async (
  url: string, 
  data: any, 
  maxRetries: number = 3,
  delay: number = 1000
) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await axios.post(url, data, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000 // 10 segundos de timeout
      });
      return response;
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error;
      }
      console.log(`🔄 Reintentando request (${i + 1}/${maxRetries})...`);
      await wait(delay);
    }
  }
  throw new Error('Request failed after all retries');
};

// Función para verificar que la API está disponible
export const checkApiAvailability = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/ping/ping`, {
      timeout: 5000
    });
    return response.status === 200;
  } catch (error) {
    console.log('⚠️  API no disponible, esperando...');
    return false;
  }
};

// Función para esperar a que la API esté disponible
export const waitForApi = async (maxAttempts: number = 10) => {
  for (let i = 0; i < maxAttempts; i++) {
    if (await checkApiAvailability()) {
      console.log('✅ API disponible');
      return true;
    }
    console.log(`⏳ Esperando API... (${i + 1}/${maxAttempts})`);
    await wait(2000);
  }
  throw new Error('API no disponible después de múltiples intentos');
};

// Función para limpiar logs después de tests
export const cleanupLogs = () => {
  // Limpiar cualquier operación pendiente
  jest.clearAllTimers();
  
  // Esperar un poco para que los logs se completen
  return wait(100);
};

// Función para manejar operaciones asíncronas de manera segura
export const safeAsyncOperation = async (
  operation: () => Promise<any>,
  operationName: string,
  fallbackValue: any = null
) => {
  try {
    return await operation();
  } catch (error) {
    if (handleDuplicateError(operationName, error)) {
      console.log(`ℹ️  ${operationName}: Operación exitosa (entidad ya existe)`);
      return fallbackValue;
    }
    console.error(formatErrorMessage(operationName, error));
    throw error;
  }
};

// Función para crear entidades de manera segura
export const safeCreateEntity = async (
  endpoint: string,
  data: any,
  entityName: string
) => {
  return safeAsyncOperation(
    async () => {
      const response = await makeRequestWithRetry(`${API_BASE_URL}${BASE_URL}${endpoint}`, data);
      if (response) {
        console.log(formatSuccessMessage(`Crear ${entityName}`, response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
        return response;
      }
      throw new Error('No se pudo obtener respuesta del servidor');
    },
    `Crear ${entityName}`,
    { status: 200, data: { success: true, message: `${entityName} ya existe` } }
  );
};

// Función para obtener entidades de manera segura
export const safeGetEntity = async (
  endpoint: string,
  data: any,
  entityName: string
) => {
  return safeAsyncOperation(
    async () => {
      const response = await makeRequestWithRetry(`${API_BASE_URL}${BASE_URL}${endpoint}`, data);
      if (response) {
        console.log(formatSuccessMessage(`Obtener ${entityName}`, response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
        return response;
      }
      throw new Error('No se pudo obtener respuesta del servidor');
    },
    `Obtener ${entityName}`
  );
};

// Función para obtener todas las entidades de manera segura
export const safeGetAllEntities = async (
  endpoint: string,
  data: any,
  entityName: string
) => {
  return safeAsyncOperation(
    async () => {
      const response = await makeRequestWithRetry(`${API_BASE_URL}${BASE_URL}${endpoint}`, data);
      if (response) {
        console.log(formatSuccessMessage(`Obtener Todos los ${entityName}`, response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
        return response;
      }
      throw new Error('No se pudo obtener respuesta del servidor');
    },
    `Obtener Todos los ${entityName}`
  );
};

// Configuración de timeouts
export const TEST_TIMEOUTS = {
  SHORT: 5000,
  MEDIUM: 10000,
  LONG: 30000,
  VERY_LONG: 60000
};

// Configuración de delays
export const TEST_DELAYS = {
  SHORT: 100,
  MEDIUM: 500,
  LONG: 1000,
  VERY_LONG: 2000
}; 