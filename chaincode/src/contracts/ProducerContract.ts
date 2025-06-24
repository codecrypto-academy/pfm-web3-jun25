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
        console.log('El ledger ha sido inicializado.');
        // Puedes precargar algunos datos si es necesario para pruebas.
    }

    // --- Funciones para el Productor ---

    /**
     * Registra un nuevo productor en el sistema.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param idProducer El ID único del productor.
     * @param nombre El nombre del productor.
     * @param direccion La dirección del productor.
     * @param telefono El teléfono del productor.
     * @param email El email del productor.
     * @param certificaciones Un JSON string de las certificaciones (opcional).
     */
    @Transaction()
    public async createProducer(
        ctx: Context,
        idProducer: string,
        nombre: string,
        direccion: string, 
        telefono: string,
        email: string,
        certificaciones?: string,
    ): Promise<void> {
        const clientIdentity: ClientIdentity = ctx.clientIdentity;
        const invokingMSP = clientIdentity.getMSPID();

        if (invokingMSP !== ADMIN_MSP) {
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede registrar agricultores.`);
        }

        const agricultorJSON = await ctx.stub.getState(idProducer);
        if (agricultorJSON && agricultorJSON.length > 0) {
            throw new Error(`El agricultor con ID '${idProducer}' ya existe.`);
        }

        const nuevoAgricultor: Producer = {
            idProducer,
            nombre,
            direccion,
            telefono,
            email,
            certificaciones: certificaciones ? JSON.parse(certificaciones) : [],
            fechaRegistro: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        };

        await ctx.stub.putState(idProducer, Buffer.from(JSON.stringify(nuevoAgricultor)));
        console.log(`Agricultor '${idProducer}' registrado por '${invokingMSP}'.`);
    }

    /**
     * Consulta un productor existente.
     * @param ctx El contexto de la transacción.
     * @param idProducer El ID del productor a consultar.
     */
    @Transaction()
    public async getProducer(ctx: Context, idProducer: string): Promise<string> {
        try {
            const producerAsBytes = await ctx.stub.getState(idProducer);
            if (!producerAsBytes || producerAsBytes.length === 0) {
                throw new Error(`El productor con ID '${idProducer}' no existe.`);
            }
            return producerAsBytes.toString();            
        } catch (error) {
            throw new Error(`Error al consultar el productor con ID '${idProducer}': ${error}`);
        }
    }

    /**
     * Actualiza la información de un productor existente.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param idProducer El ID del productor a actualizar.
     * @param nombre El nuevo nombre del productor.
     * @param direccion La nueva dirección del productor.
     * @param telefono El nuevo teléfono del productor.
     * @param email El nuevo email del productor.
     * @param certificaciones Un JSON string de las nuevas certificaciones (opcional).
     */
    @Transaction()
    public async updateProducer(
        ctx: Context,
        idProducer: string,
        nombre: string,
        direccion: string, 
        telefono: string,
        email: string,
        certificaciones?: string,
    ): Promise<void> {
        const clientIdentity: ClientIdentity = ctx.clientIdentity;
        const invokingMSP = clientIdentity.getMSPID();

        if (invokingMSP !== ADMIN_MSP) {
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede actualizar información de agricultores.`);
        }

        const producerAsBytes = await ctx.stub.getState(idProducer);
        if (!producerAsBytes || producerAsBytes.length === 0) {
            throw new Error(`El productor con ID '${idProducer}' no existe.`);
        }

        const producer: Producer = JSON.parse(producerAsBytes.toString());

        producer.nombre = nombre;
        producer.direccion = direccion;
        producer.telefono = telefono;
        producer.email = email;
        producer.certificaciones = certificaciones ? JSON.parse(certificaciones) : [];

        await ctx.stub.putState(idProducer, Buffer.from(JSON.stringify(producer)));
        console.log(`Productor '${idProducer}' actualizado por '${invokingMSP}'.`);
    }

    /**
     * Elimina un agricultor existente.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param idProducer El ID del productor a eliminar.
     */
    @Transaction()
    public async deleteProducer(ctx: Context, idProducer: string): Promise<void> {
        const clientIdentity: ClientIdentity = ctx.clientIdentity;
        const invokingMSP = clientIdentity.getMSPID();
        if (invokingMSP !== ADMIN_MSP) {
            throw new Error(`ACCESO DENEGADO: Solo un Administrador (${ADMIN_MSP}) puede eliminar agricultores.`);
        }
        
        const producerAsBytes = await ctx.stub.getState(idProducer);
        if (!producerAsBytes || producerAsBytes.length === 0) {
            throw new Error(`El productor con ID '${idProducer}' no existe.`);
        }
        
        await ctx.stub.deleteState(idProducer);
        console.log(`Productor '${idProducer}' eliminado por '${invokingMSP}'.`);
    }

}