import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { Factory } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'FactoryContract', description: 'Contrato inteligente para la gestión de las fábricas' })
export class FactoryContract extends Contract {

  constructor() {
    super('FactoryContract');
  }

  // Formatear el key para la fábrica
  private getFactoryKey(wallet: string): string {
    return `factory:${wallet}`;
  }

  /**
   * Inicializa el ledger. Se ejecuta una sola vez cuando se despliega el chaincode.
   */
  @Transaction()
  public async InitLedger(ctx: Context, signer: string, message: string, signature: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const factories: Factory[] = [
      {
        wallet: "0x4567890123456789012345678901234567890123",
        signer: signer,
        name: "Fábrica 1",
        address: "Dirección Fábrica 1",
        phone: "1234567890",
        email: "fabrica1@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      },
      {
        wallet: "0x5678901234567890123456789012345678901234",
        signer: signer,
        name: "Fábrica 2",
        address: "Dirección Fábrica 2",
        phone: "1234567890",
        email: "fabrica2@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      },
      {
        wallet: "0x6789012345678901234567890123456789012345",
        signer: signer,
        name: "Fábrica 3",
        address: "Dirección Fábrica 3",
        phone: "1234567890",
        email: "fabrica3@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      }
    ]

    for (const factory of factories) {
      await ctx.stub.putState(this.getFactoryKey(factory.wallet), Buffer.from(JSON.stringify(factory)));
    }

    console.log('El ledger de fábricas ha sido inicializado.');
  }

  // --- Funciones para la Fábrica ---

  /**
   * Registra una nueva fábrica en el sistema.
   * Solo puede ser invocada por un Administrador o el Super Master.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet de la fábrica.
   * @param name El nombre de la fábrica.
   * @param address La dirección de la fábrica.
   * @param phone El teléfono de la fábrica.
   * @param email El email de la fábrica.
   */
  @Transaction()
  public async createFactory(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const factoryJSON = await ctx.stub.getState(this.getFactoryKey(wallet));
    if (factoryJSON.length > 0) {
      throw new Error(`La fábrica con ID '${wallet}' ya existe.`);
    }

    const newFactory: Factory = {
      wallet: wallet,
      signer: signer,
      name: name,
      address: address,
      phone: phone,
      email: email,
      creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
    };

    await ctx.stub.putState(this.getFactoryKey(wallet), Buffer.from(JSON.stringify(newFactory)));
    console.log(`Fábrica '${wallet}' registrada por '${signer}'.`);
  }

  /**
   * Consulta una fábrica existente.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet de la fábrica a consultar.
   */
  @Transaction()
  public async getFactory(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      const factoryAsBytes = await ctx.stub.getState(this.getFactoryKey(wallet));
      if (!factoryAsBytes || factoryAsBytes.length === 0) {
        throw new Error(`La fábrica con ID '${wallet}' no existe.`);
      }
      return factoryAsBytes.toString();
    } catch (error) {
      throw new Error(`Error al consultar la fábrica con ID '${wallet}': ${error}`);
    }
  }

  /**
   * Obtiene todas las fábricas registradas.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de fábricas.
   */
  @Transaction()
  public async getAllFactories(ctx: Context, signer: string, message: string, signature: string): Promise<Factory[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'factory:';
    const endKey = 'factory:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: Factory[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const factoryString = Buffer.from(result.value.value.toString()).toString('utf8');
      let factory: Factory;
      try {
        factory = JSON.parse(factoryString);
        allResults.push(factory);
      } catch (error) {
        console.log(`Error parsing factory: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Actualiza la información de una fábrica existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet de la fábrica a actualizar.
   * @param name El nuevo nombre de la fábrica.
   * @param address La nueva dirección de la fábrica.
   * @param phone El nuevo teléfono de la fábrica.
   * @param email El nuevo email de la fábrica.
   */
  @Transaction()
  public async updateFactory(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    wallet: string,
    name: string,
    address: string,
    phone: string,
    email: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const factoryAsBytes = await ctx.stub.getState(this.getFactoryKey(wallet));
    if (!factoryAsBytes || factoryAsBytes.length === 0) {
      throw new Error(`La fábrica con ID '${wallet}' no existe.`);
    }

    const factory: Factory = JSON.parse(factoryAsBytes.toString());

    factory.name = name;
    factory.address = address;
    factory.phone = phone;
    factory.email = email;
    factory.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(this.getFactoryKey(wallet), Buffer.from(JSON.stringify(factory)));
    console.log(`Fábrica '${wallet}' actualizada por '${signer}'.`);
  }

  /**
   * Elimina una fábrica existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet de la fábrica a eliminar.
   */
  @Transaction()
  public async deleteFactory(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<void> {
    const clientIdentity: ClientIdentity = ctx.clientIdentity;
    const invokingMSP = clientIdentity.getMSPID();
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const factoryAsBytes = await ctx.stub.getState(this.getFactoryKey(wallet));
    if (!factoryAsBytes || factoryAsBytes.length === 0) {
      throw new Error(`La fábrica con ID '${wallet}' no existe.`);
    }

    await ctx.stub.deleteState(this.getFactoryKey(wallet));
    console.log(`Fábrica '${wallet}' eliminada por '${signer}'.`);
  }

}
