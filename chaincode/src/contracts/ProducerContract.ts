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
        console.log('El ledger de productores ha sido inicializado.');
        // Puedes precargar algunos datos si es necesario para pruebas.
    }

    // --- Funciones para el Productor ---

    /**
     * Registra un nuevo productor en el sistema.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet La wallet del productor.
     * @param name El nombre del productor.
     * @param address La dirección del productor.
     * @param phone El teléfono del productor.
     * @param email El email del productor.
     * @param certificaciones Un JSON string de las certificaciones (opcional).
     */
    @Transaction()
    public async createProducer(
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
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede registrar agricultores.`);
        }

        const agricultorJSON = await ctx.stub.getState(wallet);
        if (agricultorJSON && agricultorJSON.length > 0) {
            throw new Error(`El agricultor con ID '${wallet}' ya existe.`);
        }

        const newProducer: Producer = {
            wallet,
            name,
            address,
            phone,
            email,
            certification: certificaciones ? JSON.parse(certificaciones) : [],
            creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        };

        await ctx.stub.putState(wallet, Buffer.from(JSON.stringify(newProducer)));
        console.log(`Agricultor '${wallet}' registrado por '${invokingMSP}'.`);
    }

    /**
     * Consulta un productor existente.
     * @param ctx El contexto de la transacción.
     * @param wallet El wallet del productor a consultar.
     */
    @Transaction()
    public async getProducer(ctx: Context, wallet: string): Promise<string> {
        try {
            const producerAsBytes = await ctx.stub.getState(wallet);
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
        const resultsIterator = await ctx.stub.getQueryResult('SELECT * FROM Producer');
        const allResults: Producer[] = [];
        let result = await resultsIterator.next();
        while (result.value) {
            const json = JSON.parse(result.value.toString());
            allResults.push(json);
            result = await resultsIterator.next();
        }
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

        const producerAsBytes = await ctx.stub.getState(wallet);
        if (!producerAsBytes || producerAsBytes.length === 0) {
            throw new Error(`El productor con ID '${wallet}' no existe.`);
        }

        const producer: Producer = JSON.parse(producerAsBytes.toString());

        producer.name = name;
        producer.address = address;
        producer.phone = phone;
        producer.email = email;
        producer.certification = certificaciones ? JSON.parse(certificaciones) : [];

        await ctx.stub.putState(wallet, Buffer.from(JSON.stringify(producer)));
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
        
        const producerAsBytes = await ctx.stub.getState(wallet);
        if (!producerAsBytes || producerAsBytes.length === 0) {
            throw new Error(`El productor con ID '${wallet}' no existe.`);
        }
        
        await ctx.stub.deleteState(wallet);
        console.log(`Productor '${wallet}' eliminado por '${invokingMSP}'.`);
    }

}