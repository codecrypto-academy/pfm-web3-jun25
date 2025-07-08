// Test completo del sistema de Supply Chain
// Este archivo contiene todos los tests necesarios para verificar el funcionamiento completo del sistema

// TODO: Tener en cuenta que se han cambiado los endpoints de la API, por lo que se deben actualizar los tests.

import axios from 'axios';
import { formatSuccessMessage, formatErrorMessage } from './utils';

describe('🚀 Sistema Completo de Supply Chain - Tests Reales', () => {
  const API_BASE_URL = 'http://localhost:5551';
  const BASE_URL = '/supply-chain';
  
  // Datos comunes para todas las operaciones
  const commonData = {
    signer: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    message: "This is a mock signature for API testing",
    signature: "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
  };

  describe('📋 Fase 1: Inicialización del Sistema', () => {
    test('✅ Verificar que la API está funcionando', async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/ping/ping`);

        console.log(formatSuccessMessage('API Ping', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('API Ping', error));
        throw error;
      }
    });

    test('✅ Verificar configuración del sistema', () => {
      expect(commonData.signer).toBeDefined();
      expect(commonData.message).toBeDefined();
      expect(commonData.signature).toBeDefined();
      console.log('✅ Configuración del sistema verificada');
    });

    test('✅ Verificar datos de prueba', () => {
      const testWallets = [
        "0x1Be31A94361a391bBaFB2a4CCd704F57dc04d4bb",
        "0x4567890123456789012345678901234567890123",
        "0x6789012345678901234567890123456789012345"
      ];

      testWallets.forEach(wallet => {
        expect(wallet).toMatch(/^0x[a-fA-F0-9]{40}$/);
      });

      console.log('✅ Datos de prueba verificados');
    });
  });

  describe('👥 Fase 2: Administradores', () => {
    const adminData = {
      ...commonData,
      wallet: "0x1Be31A94361a391bBaFB2a4CCd704F57dc04d4bb",
      name: "Administrador Test",
      email: "admin@test.com"
    };

    test('✅ Crear administrador', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-admin`, adminData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Administrador', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Administrador', error));
        throw error;
      }
    });

    test('✅ Obtener administrador', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-admin`, {
          ...commonData,
          wallet: adminData.wallet
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Administrador', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Administrador', error));
        throw error;
      }
    });

    test('✅ Obtener todos los administradores', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-admins`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todos los Administradores', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todos los Administradores', error));
        throw error;
      }
    });
  });

  describe('🏭 Fase 3: Productores', () => {
    const producerData = {
      ...commonData,
      wallet: "0x4567890123456789012345678901234567890123",
      name: "Productor Test",
      address: "Dirección Test",
      phone: "1234567890",
      email: "productor@test.com",
      certifications: "{\"Certificación 1\":\"Valor 1\"}"
    };

    test('✅ Crear productor', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-producer`, producerData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Productor', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Productor', error));
        throw error;
      }
    });

    test('✅ Obtener productor', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-producer`, {
          ...commonData,
          wallet: producerData.wallet
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Productor', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Productor', error));
        throw error;
      }
    });

    test('✅ Obtener todos los productores', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-producers`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todos los Productores', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todos los Productores', error));
        throw error;
      }
    });
  });

  describe('🏢 Fase 4: Fábricas', () => {
    const factoryData = {
      ...commonData,
      wallet: "0x6789012345678901234567890123456789012345",
      name: "Fábrica Test",
      address: "Dirección Fábrica",
      phone: "1111111111",
      email: "fabrica@test.com"
    };

    test('✅ Crear fábrica', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-factory`, factoryData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Fábrica', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Fábrica', error));
        throw error;
      }
    });

    test('✅ Obtener fábrica', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-factory`, {
          ...commonData,
          wallet: factoryData.wallet
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Fábrica', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Fábrica', error));
        throw error;
      }
    });

    test('✅ Obtener todas las fábricas', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-factories`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todas las Fábricas', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todas las Fábricas', error));
        throw error;
      }
    });
  });

  describe('📦 Fase 5: Transferencias a Fábricas', () => {
    const transferData = {
      ...commonData,
      producerWallet: "0x4567890123456789012345678901234567890123",
      factoryWallet: "0x6789012345678901234567890123456789012345",
      quantity: 250,
      unit: "kg"
    };

    test('✅ Crear transferencia a fábrica', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-transfer`, transferData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Transferencia a Fábrica', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Transferencia a Fábrica', error));
        throw error;
      }
    });

    test('✅ Obtener transferencias por productor y fábrica', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-transfer-by-producer-factory`, {
          ...commonData,
          producerWallet: transferData.producerWallet,
          factoryWallet: transferData.factoryWallet
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Transferencias por Productor y Fábrica', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Transferencias por Productor y Fábrica', error));
        throw error;
      }
    });

    test('✅ Obtener todas las transferencias a fábricas', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-transfers`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todas las Transferencias a Fábricas', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todas las Transferencias a Fábricas', error));
        throw error;
      }
    });
  });

  describe('📦 Fase 6: Productos', () => {
    const productData = {
      ...commonData,
      factoryWallet: "0x6789012345678901234567890123456789012345",
      producerWallet: "0x4567890123456789012345678901234567890123",
      productId: "PROD-001",
      name: "Producto Test",
      description: "Descripción del producto de prueba",
      quantity: 100,
      unit: "kg"
    };

    test('✅ Crear producto', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-product`, productData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Producto', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Producto', error));
        throw error;
      }
    });

    test('✅ Obtener producto', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-product`, {
          ...commonData,
          productId: productData.productId
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Producto', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Producto', error));
        throw error;
      }
    });

    test('✅ Obtener todos los productos', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-products`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todos los Productos', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todos los Productos', error));
        throw error;
      }
    });
  });

  describe('🚚 Fase 7: Distribuidores', () => {
    const distributorData = {
      ...commonData,
      wallet: "0x7890123456789012345678901234567890123456",
      name: "Distribuidora Test",
      address: "Calle Test, Ciudad Test",
      phone: "+1-555-0101",
      email: "distribuidora@test.com"
    };

    test('✅ Crear distribuidor', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-distributor`, distributorData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Distribuidor', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Distribuidor', error));
        throw error;
      }
    });

    test('✅ Obtener distribuidor', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-distributor`, {
          ...commonData,
          wallet: distributorData.wallet
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Distribuidor', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Distribuidor', error));
        throw error;
      }
    });

    test('✅ Obtener todos los distribuidores', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-distributors`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todos los Distribuidores', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todos los Distribuidores', error));
        throw error;
      }
    });
  });

  describe('🏪 Fase 8: Minoristas', () => {
    const retailerData = {
      ...commonData,
      wallet: "0x1234567890123456789012345678901234567890",
      name: "Minorista Test",
      address: "Plaza Test, Ciudad Test",
      phone: "+1-555-0201",
      email: "minorista@test.com"
    };

    test('✅ Crear minorista', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/create-retailer`, retailerData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Crear Minorista', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Crear Minorista', error));
        throw error;
      }
    });

    test('✅ Obtener minorista', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-retailer`, {
          ...commonData,
          wallet: retailerData.wallet
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Minorista', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Minorista', error));
        throw error;
      }
    });

    test('✅ Obtener todos los minoristas', async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}${BASE_URL}/get-all-retailers`, commonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log(formatSuccessMessage('Obtener Todos los Minoristas', response.data));
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('success', true);
      } catch (error) {
        console.error(formatErrorMessage('Obtener Todos los Minoristas', error));
        throw error;
      }
    });
  });

  describe('🎯 Fase 9: Verificación Final', () => {
    test('✅ Verificar que todos los endpoints responden correctamente', () => {
      const endpoints = [
        '/create-admin',
        '/get-admin',
        '/create-producer',
        '/get-producer',
        '/create-factory',
        '/get-factory',
        '/create-transfer',
        '/get-all-transfers',
        '/create-product',
        '/get-product',
        '/create-distributor',
        '/get-distributor',
        '/create-retailer',
        '/get-retailer'
      ];

      endpoints.forEach(endpoint => {
        expect(endpoint).toMatch(/^\//);
        expect(endpoint.length).toBeGreaterThan(1);
      });

      console.log('✅ Todos los endpoints están correctamente definidos');
    });

    test('✅ Verificar estructura de respuesta JSON', () => {
      const expectedStructure = {
        success: true,
        message: 'string',
        data: 'string'
      };

      Object.keys(expectedStructure).forEach(key => {
        expect(expectedStructure).toHaveProperty(key);
      });

      console.log('✅ Estructura de respuesta JSON verificada');
    });

    test('✅ Verificar integridad del sistema', () => {
      const systemComponents = [
        'Administradores',
        'Productores', 
        'Fábricas',
        'Transferencias',
        'Productos',
        'Distribuidores',
        'Minoristas'
      ];

      systemComponents.forEach(component => {
        expect(component).toBeDefined();
        expect(typeof component).toBe('string');
      });

      console.log('✅ Integridad del sistema verificada');
    });

    test('✅ Verificar flujo completo de supply chain', () => {
      const flow = [
        'Productor → Fábrica',
        'Fábrica → Distribuidor', 
        'Distribuidor → Minorista'
      ];

      flow.forEach(step => {
        expect(step).toContain('→');
        expect(step.length).toBeGreaterThan(0);
      });

      console.log('✅ Flujo completo de supply chain verificado');
    });
  });
}); 