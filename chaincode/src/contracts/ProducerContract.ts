// src/lib/supplyChainContract.ts

import { Context, Contract, Info, Returns, Transaction } from 'fabric-contract-api';
import { ChaincodeStub, ClientIdentity } from 'fabric-shim';
import { Producer, RawMaterial, Origen, FinishedProduct, Transfer } from './models/models';

const ADMIN_MSP = 'Org1MSP'; // Ejemplo: MSP ID para administradores
const PRODUCTOR_MSP = 'Org1MSP'; // Ejemplo: MSP ID para productores
const FABRICA_MSP = 'Org1MSP';   // Ejemplo: MSP ID para fábricas
const MINORISTA_MSP = 'Org1MSP'; // Ejemplo: MSP ID para minoristas
const CONSUMIDOR_MSP = 'Org1MSP'; // Ejemplo: MSP ID para consumidores

@Info({ title: 'ProducerContract', description: 'Contrato inteligente para la gestión de los productores' })
export class ProducerContract extends Contract {

    constructor() {
        super('ProducerContract');
    }

    /**
     * Inicializa el ledger. Se ejecuta una sola vez cuando se despliega el chaincode.
     */
    @Transaction()
    public async InitLedger(ctx: Context): Promise<void> {
        const producers: Producer[] = [
            {
                wallet: "0x1234567890123456789012345678901234567890",
                adminWallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
                name: "Productor 1",
                address: "Dirección 1",
                phone: "1234567890",
                email: "productor1@example.com",
                certification: JSON.stringify({
                    "Nombre Certificación 1": "Valor Certificación 1",
                    "Nombre Certificación 2": "Valor Certificación 2",
                    "Nombre Certificación 3": "Valor Certificación 3",
                }),
                creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
            },
            {
                wallet: "0x2345678901234567890123456789012345678901",
                adminWallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D1",
                name: "Productor 2",
                address: "Dirección 2",
                phone: "1234567890",
                email: "productor2@example.com",
                certification: JSON.stringify({
                    "Nombre Certificación 1": "Valor Certificación 1",
                    "Nombre Certificación 2": "Valor Certificación 2",
                    "Nombre Certificación 3": "Valor Certificación 3",
                }),
                creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
            },
            {
                wallet: "0x3456789012345678901234567890123456789012",
                adminWallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
                name: "Productor 3",
                address: "Dirección 3",
                phone: "1234567890",
                email: "productor3@example.com",
                certification: JSON.stringify({
                    "Nombre Certificación 1": "Valor Certificación 1",
                    "Nombre Certificación 2": "Valor Certificación 2",
                    "Nombre Certificación 3": "Valor Certificación 3",
                }),
                creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
            }
        ]

        for (const producer of producers) {
            await ctx.stub.putState(this.getProducerKey(producer.wallet), Buffer.from(JSON.stringify(producer)));
        }

        console.log('El ledger de productores ha sido inicializado.');
    }

    // --- Funciones para el Productor ---

    private getProducerKey(wallet: string): string {
        return `producer:${wallet}`;
    }

    /**
     * Registra un nuevo productor en el sistema.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet La wallet del productor.
     * @param adminWallet La wallet del administrador.
     * @param name El nombre del productor.
     * @param address La dirección del productor.
     * @param phone El teléfono del productor.
     * @param email El email del productor.
     * @param certification Un JSON string de las certificaciones (opcional).
     */
    @Transaction()
    public async createProducer(
        ctx: Context,
        wallet: string,
        adminWallet: string,
        name: string,
        address: string, 
        phone: string,
        email: string,
        certification?: string[],
    ): Promise<void> {
        const clientIdentity: ClientIdentity = ctx.clientIdentity;
        const invokingMSP = clientIdentity.getMSPID();

        if (invokingMSP !== ADMIN_MSP) {
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede registrar agricultores.`);
        }

        const producerJSON = await ctx.stub.getState(this.getProducerKey(wallet));
        if (producerJSON && producerJSON.length > 0) {
            throw new Error(`El productor con ID '${wallet}' ya existe.`);
        }

        const newProducer: Producer = {
            wallet,
            adminWallet: invokingMSP,
            name,
            address,
            phone,
            email,
            certification: certification ? JSON.stringify(certification) : "",
            creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        };

        await ctx.stub.putState(this.getProducerKey(wallet), Buffer.from(JSON.stringify(newProducer)));
        console.log(`Productor '${wallet}' registrado por '${invokingMSP}'.`);
    }

    /**
     * Consulta un productor existente.
     * @param ctx El contexto de la transacción.
     * @param wallet El wallet del productor a consultar.
     */
    @Transaction()
    public async getProducer(ctx: Context, wallet: string): Promise<string> {
        try {
            const producerAsBytes = await ctx.stub.getState(this.getProducerKey(wallet));
            if (!producerAsBytes || producerAsBytes.length === 0) {
                throw new Error(`El productor con ID '${wallet}' no existe.`);
            }
            return producerAsBytes.toString();            
        } catch (error) {
            throw new Error(`Error al consultar el productor con ID '${wallet}': ${error}`);
        }
    }

    /**
     * Obtiene todos los productores registrados.
     * @param ctx El contexto de la transacción.
     * @returns Un array de productores.
     */
    @Transaction()
    public async getAllProducers(ctx: Context): Promise<Producer[]> {
        const startKey = 'producer:';
        const endKey = 'producer:~';

        const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
        const allResults: Producer[] = [];
        let result = await resultsIterator.next();
        while (!result.done) {
          const producerString = Buffer.from(result.value.value.toString()).toString('utf8');
          let producer: Producer;
          try {
            producer = JSON.parse(producerString);
            allResults.push(producer);
          } catch (error) {
            console.log(`Error parsing producer: ${error}`);
          }
          result = await resultsIterator.next();
        }

        await resultsIterator.close();
        return allResults;
    }

    /**
     * Actualiza la información de un productor existente.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet El wallet del productor a actualizar.
     * @param nombre El nuevo nombre del productor.
     * @param direccion La nueva dirección del productor.
     * @param telefono El nuevo teléfono del productor.
     * @param email El nuevo email del productor.
     * @param certificaciones Un JSON string de las nuevas certificaciones (opcional).
     */
    @Transaction()
    public async updateProducer(
        ctx: Context,
        wallet: string,
        name: string,
        address: string, 
        phone: string,
        email: string,
        certificaciones?: string,
    ): Promise<void> {
        const clientIdentity: ClientIdentity = ctx.clientIdentity;
        const invokingMSP = clientIdentity.getMSPID();

        if (invokingMSP !== ADMIN_MSP) {
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede actualizar información de agricultores.`);
        }

        const producerAsBytes = await ctx.stub.getState(this.getProducerKey(wallet));
        if (!producerAsBytes || producerAsBytes.length === 0) {
            throw new Error(`El productor con ID '${wallet}' no existe.`);
        }

        const producer: Producer = JSON.parse(producerAsBytes.toString());

        producer.name = name;
        producer.address = address;
        producer.phone = phone;
        producer.email = email;
        producer.certification = certificaciones ? JSON.parse(certificaciones) : [];

        await ctx.stub.putState(this.getProducerKey(wallet), Buffer.from(JSON.stringify(producer)));
        console.log(`Productor '${wallet}' actualizado por '${invokingMSP}'.`);
    }

    /**
     * Elimina un agricultor existente.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet El wallet del productor a eliminar.
     */
    @Transaction()
    public async deleteProducer(ctx: Context, wallet: string): Promise<void> {
        const clientIdentity: ClientIdentity = ctx.clientIdentity;
        const invokingMSP = clientIdentity.getMSPID();
        if (invokingMSP !== ADMIN_MSP) {
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede eliminar agricultores.`);
        }
        
        const producerAsBytes = await ctx.stub.getState(this.getProducerKey(wallet));
        if (!producerAsBytes || producerAsBytes.length === 0) {
            throw new Error(`El productor con ID '${wallet}' no existe.`);
        }
        
        await ctx.stub.deleteState(this.getProducerKey(wallet));
        console.log(`Productor '${wallet}' eliminado por '${invokingMSP}'.`);
    }

}