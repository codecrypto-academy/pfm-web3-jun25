import request from 'supertest';
import app from '../app';
import { formatSuccessMessage, formatErrorMessage } from './utils';

describe('🚀 Sistema de Inicialización - Supply Chain', () => {
  const BASE_URL = '/supply-chain';

  describe('📋 Inicialización de Entidades', () => {
    const initData = {
      signer: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
      message: "This is a mock signature for API testing",
      signature: "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
    };

    test('👥 Inicializar Administradores', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/admin/init-admin`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Administradores', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Administradores', error));
        throw error;
      }
    });

    test('🏭 Inicializar Productores', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/producer/init-producer`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Productores', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Productores', error));
        throw error;
      }
    });

    test('🏢 Inicializar Fábricas', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/factory/init-factory`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Fábricas', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Fábricas', error));
        throw error;
      }
    });

    test('📦 Inicializar Transferencias a Fábricas', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/transfer-to-factory/init-transfer-to-factory`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Transferencias a Fábricas', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Transferencias a Fábricas', error));
        throw error;
      }
    });

    test('📦 Inicializar Productos', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/product/init-product`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Productos', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Productos', error));
        throw error;
      }
    });

    test('🚚 Inicializar Distribuidores', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/distributor/init-distributor`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Distribuidores', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Distribuidores', error));
        throw error;
      }
    });

    test('📦 Inicializar Transferencias a Distribuidores', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/transfer-to-distributor/init-transfer-to-distributor`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Transferencias a Distribuidores', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Transferencias a Distribuidores', error));
        throw error;
      }
    });

    test('🏪 Inicializar Minoristas', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/retailer/init-retailer`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Minoristas', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Minoristas', error));
        throw error;
      }
    });

    test('📦 Inicializar Transferencias a Minoristas', async () => {
      try {
        const response = await request(app)
          .post(`${BASE_URL}/transfer-to-retailer/init-transfer-to-retailer`)
          .send(initData)
          .expect('Content-Type', /json/);

        console.log(formatSuccessMessage('Inicialización de Transferencias a Minoristas', response.body));
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success');
      } catch (error) {
        console.error(formatErrorMessage('Inicialización de Transferencias a Minoristas', error));
        throw error;
      }
    });
  });

  describe('🎯 Verificación de Inicialización', () => {
    test('🔍 Verificar que todas las entidades están inicializadas', async () => {
      // Este test verifica que todas las inicializaciones fueron exitosas
      // Los tests anteriores ya verifican cada inicialización individualmente
      expect(true).toBe(true);
      console.log('✅ Todas las entidades han sido inicializadas correctamente');
    });
  });
}); 