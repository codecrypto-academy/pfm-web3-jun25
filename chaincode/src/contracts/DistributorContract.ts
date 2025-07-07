import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { Distributor } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'DistributorContract', description: 'Contrato inteligente para la gestión de distribuidores' })
export class DistributorContract extends Contract {

  constructor() {
    super('DistributorContract');
  }

  // Formatear el key para el distribuidor
  private getDistributorKey(wallet: string): string {
    return `distributor:${wallet}`;
  }

  /**
   * Inicializa el ledger. Se ejecuta una sola vez cuando se despliega el chaincode.
   */
  @Transaction()
  public async InitLedger(ctx: Context, signer: string, message: string, signature: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const timestamp = ctx.stub.getTxTimestamp().seconds.toNumber();
    const distributors: Distributor[] = [
      {
        signer: signer,
        wallet: "0x7890123456789012345678901234567890123456",
        name: "Distribuidora Central",
        address: "Calle Principal 123, Ciudad Central",
        phone: "+1-555-0101",
        email: "info@distribuidoracentral.com",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        wallet: "0x8901234567890123456789012345678901234567",
        name: "Distribuidora Norte",
        address: "Avenida Norte 456, Ciudad Norte",
        phone: "+1-555-0102",
        email: "contacto@distribuidoranorte.com",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        wallet: "0x9012345678901234567890123456789012345678",
        name: "Distribuidora Sur",
        address: "Boulevard Sur 789, Ciudad Sur",
        phone: "+1-555-0103",
        email: "ventas@distribuidorasur.com",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      }
    ]

    for (const distributor of distributors) {
      const distributorKey = this.getDistributorKey(distributor.wallet);
      await ctx.stub.putState(distributorKey, Buffer.from(JSON.stringify(distributor)));
    }

    console.log('El ledger de distribuidores ha sido inicializado.');
  }

  // --- Funciones para los Distribuidores ---

  /**
   * Registra un nuevo distribuidor.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del distribuidor.
   * @param name El nombre del distribuidor.
   * @param address La dirección del distribuidor.
   * @param phone El teléfono del distribuidor.
   * @param email El email del distribuidor.
   */
  @Transaction()
  public async createDistributor(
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

    const distributorKey = this.getDistributorKey(wallet);
    const distributorJSON = await ctx.stub.getState(distributorKey);
    if (distributorJSON.length > 0) {
      throw new Error(`El distribuidor con wallet '${wallet}' ya existe.`);
    }

    const timestamp = ctx.stub.getTxTimestamp().seconds.toNumber();
    const newDistributor: Distributor = {
      signer: signer,
      wallet: wallet,
      name: name,
      address: address,
      phone: phone,
      email: email,
      creationDate: new Date(timestamp * 1000).toISOString(),
      updatedAt: new Date(timestamp * 1000).toISOString(),
    };

    await ctx.stub.putState(distributorKey, Buffer.from(JSON.stringify(newDistributor)));
    console.log(`Distribuidor '${name}' registrado por '${signer}'.`);
  }

  /**
   * Consulta un distribuidor específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o distribuidor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del distribuidor.
   */
  @Transaction()
  public async getDistributor(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      const distributorKey = this.getDistributorKey(wallet);
      const distributorAsBytes = await ctx.stub.getState(distributorKey);
      if (!distributorAsBytes || distributorAsBytes.length === 0) {
        throw new Error(`El distribuidor con wallet '${wallet}' no existe.`);
      }
      return distributorAsBytes.toString();
    } catch (error) {
      throw new Error(`Error al consultar el distribuidor: ${error}`);
    }
  }

  /**
   * Obtiene todos los distribuidores registrados.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de distribuidores.
   */
  @Transaction()
  public async getAllDistributors(ctx: Context, signer: string, message: string, signature: string): Promise<Distributor[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'distributor:';
    const endKey = 'distributor:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: Distributor[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const distributorString = Buffer.from(result.value.value.toString()).toString('utf8');
      let distributor: Distributor;
      try {
        distributor = JSON.parse(distributorString);
        allResults.push(distributor);
      } catch (error) {
        console.log(`Error parsing distributor: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Actualiza un distribuidor existente.
   * Solo puede ser invocada por un Administrador o el distribuidor mismo.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o distribuidor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del distribuidor.
   * @param name El nuevo nombre del distribuidor.
   * @param address La nueva dirección del distribuidor.
   * @param phone El nuevo teléfono del distribuidor.
   * @param email El nuevo email del distribuidor.
   */
  @Transaction()
  public async updateDistributor(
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

    const distributorKey = this.getDistributorKey(wallet);
    const distributorAsBytes = await ctx.stub.getState(distributorKey);
    if (!distributorAsBytes || distributorAsBytes.length === 0) {
      throw new Error(`El distribuidor con wallet '${wallet}' no existe.`);
    }

    const distributor: Distributor = JSON.parse(distributorAsBytes.toString());

    distributor.name = name;
    distributor.address = address;
    distributor.phone = phone;
    distributor.email = email;
    distributor.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(distributorKey, Buffer.from(JSON.stringify(distributor)));
    console.log(`Distribuidor '${wallet}' actualizado por '${signer}'.`);
  }

  /**
   * Elimina un distribuidor existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del distribuidor.
   */
  @Transaction()
  public async deleteDistributor(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const distributorKey = this.getDistributorKey(wallet);
    const distributorAsBytes = await ctx.stub.getState(distributorKey);
    if (!distributorAsBytes || distributorAsBytes.length === 0) {
      throw new Error(`El distribuidor con wallet '${wallet}' no existe.`);
    }

    await ctx.stub.deleteState(distributorKey);
    console.log(`Distribuidor '${wallet}' eliminado por '${signer}'.`);
  }

}
