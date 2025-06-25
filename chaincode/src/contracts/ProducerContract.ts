import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { Producer } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'ProducerContract', description: 'Contrato inteligente para la gestión de los productores' })
export class ProducerContract extends Contract {

  constructor() {
    super('ProducerContract');
  }

  // Formatear el key para el productor
  private getProducerKey(wallet: string): string {
    return `producer:${wallet}`;
  }

  /**
   * Inicializa el ledger. Se ejecuta una sola vez cuando se despliega el chaincode.
   */
  @Transaction()
  public async InitLedger(ctx: Context, signer: string, message: string, signature: string): Promise<void> {
    if (!(await signedByAdmin(ctx, message, signature, signer))) {
      throw new Error('Operación no autorizada');
    }

    const producers: Producer[] = [
      {
        wallet: "0x1234567890123456789012345678901234567890",
        signer: signer,
        name: "Productor 1",
        address: "Dirección 1",
        phone: "1234567890",
        email: "productor1@example.com",
        certifications: JSON.stringify({
          "Nombre Certificación 1": "Valor Certificación 1",
          "Nombre Certificación 2": "Valor Certificación 2",
          "Nombre Certificación 3": "Valor Certificación 3",
        }),
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      },
      {
        wallet: "0x2345678901234567890123456789012345678901",
        signer: signer,
        name: "Productor 2",
        address: "Dirección 2",
        phone: "1234567890",
        email: "productor2@example.com",
        certifications: JSON.stringify({
          "Nombre Certificación 1": "Valor Certificación 1",
          "Nombre Certificación 2": "Valor Certificación 2",
          "Nombre Certificación 3": "Valor Certificación 3",
        }),
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),  
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      },
      {
        wallet: "0x3456789012345678901234567890123456789012",
        signer: signer,
        name: "Productor 3",
        address: "Dirección 3",
        phone: "1234567890",
        email: "productor3@example.com",
        certifications: JSON.stringify({
          "Nombre Certificación 1": "Valor Certificación 1",
          "Nombre Certificación 2": "Valor Certificación 2",
          "Nombre Certificación 3": "Valor Certificación 3",
        }),
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      }
    ]

    for (const producer of producers) {
      await ctx.stub.putState(this.getProducerKey(producer.wallet), Buffer.from(JSON.stringify(producer)));
    }

    console.log('El ledger de productores ha sido inicializado.');
  }

  // --- Funciones para el Productor ---

  /**
   * Registra un nuevo productor en el sistema.
   * Solo puede ser invocada por un Administrador o el Super Master.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del productor.
   * @param name El nombre del productor.
   * @param address La dirección del productor.
   * @param phone El teléfono del productor.
   * @param email El email del productor.
   * @param certifications Un JSON string de las certificaciones (opcional).
   */
  @Transaction()
  public async createProducer(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string,
    certifications: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, message, signature, signer))) {
      throw new Error('Operación no autorizada');
    }

    const producerJSON = await ctx.stub.getState(this.getProducerKey(wallet));
    if (producerJSON.length > 0) {
      throw new Error(`El productor con ID '${wallet}' ya existe.`);
    }

    const newProducer: Producer = {
      wallet: wallet,
      signer: signer,
      name: name,
      address: address,
      phone: phone,
      email: email,
      certifications: certifications ? certifications : "{}",
      creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
    };

    await ctx.stub.putState(this.getProducerKey(wallet), Buffer.from(JSON.stringify(newProducer)));
    console.log(`Productor '${wallet}' registrado por '${signer}'.`);
  }

  /**
   * Consulta un productor existente.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet del productor a consultar.
   */
  @Transaction()
  public async getProducer(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<string> {
    if (!(await signedByAdmin(ctx, message, signature, signer)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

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
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de productores.
   */
  @Transaction()
  public async getAllProducers(ctx: Context, signer: string, message: string, signature: string): Promise<Producer[]> {
    if (!(await signedByAdmin(ctx, message, signature, signer))) {
      throw new Error('Operación no autorizada');
    }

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
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet del productor a actualizar.
   * @param name El nuevo nombre del productor.
   * @param address La nueva dirección del productor.
   * @param phone El nuevo teléfono del productor.
   * @param email El nuevo email del productor.
   * @param certifications Un JSON string de las nuevas certificaciones (opcional).
   */
  @Transaction()
  public async updateProducer(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string,
    certifications?: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, message, signature, signer)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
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
    producer.certifications = certifications ? JSON.parse(certifications) : "{}";
    producer.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(this.getProducerKey(wallet), Buffer.from(JSON.stringify(producer)));
    console.log(`Productor '${wallet}' actualizado por '${signer}'.`);
  }

  /**
   * Elimina un agricultor existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet del productor a eliminar.
   */
  @Transaction()
  public async deleteProducer(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<void> {
    const clientIdentity: ClientIdentity = ctx.clientIdentity;
    const invokingMSP = clientIdentity.getMSPID();
    if (!(await signedByAdmin(ctx, message, signature, signer))) {
      throw new Error('Operación no autorizada');
    }

    const producerAsBytes = await ctx.stub.getState(this.getProducerKey(wallet));
    if (!producerAsBytes || producerAsBytes.length === 0) {
      throw new Error(`El productor con ID '${wallet}' no existe.`);
    }

    await ctx.stub.deleteState(this.getProducerKey(wallet));
    console.log(`Productor '${wallet}' eliminado por '${signer}'.`);
  }

}