
import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { Distributor } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'DistributorContract', description: 'Contrato inteligente para la gestión de los distribuidores' })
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

    const distributors: Distributor[] = [
      {
        wallet: "0x4567890123456789012345678901234567890123",
        signer: signer,
        name: "Distribuidor 1",
        address: "Dirección Distribuidor 1",
        phone: "111222333",
        email: "distribuidor1@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      },
      {
        wallet: "0x5678901234567890123456789012345678901234",
        signer: signer,
        name: "Distribuidor 2",
        address: "Dirección Distribuidor 2",
        phone: "444555666",
        email: "distribuidor2@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      }
    ]

    for (const distributor of distributors) {
      await ctx.stub.putState(this.getDistributorKey(distributor.wallet), Buffer.from(JSON.stringify(distributor)));
    }

    console.log('El ledger de distribuidores ha sido inicializado.');
  }

  // --- Funciones para el Distribuidor ---

  /**
   * Registra un nuevo distribuidor en el sistema.
   * Solo puede ser invocada por un Administrador o el Super Master.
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

    const distributorJSON = await ctx.stub.getState(this.getDistributorKey(wallet));
    if (distributorJSON.length > 0) {
      throw new Error(`El distribuidor con ID '${wallet}' ya existe.`);
    }

    const newDistributor: Distributor = {
      wallet: wallet,
      signer: signer,
      name: name,
      address: address,
      phone: phone,
      email: email,
      creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
    };

    await ctx.stub.putState(this.getDistributorKey(wallet), Buffer.from(JSON.stringify(newDistributor)));
    console.log(`Distribuidor '${wallet}' registrado por '${signer}'.`);
  }

  /**
   * Consulta un distribuidor existente.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet del distribuidor a consultar.
   */
  @Transaction()
  public async getDistributor(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      const distributorAsBytes = await ctx.stub.getState(this.getDistributorKey(wallet));
      if (!distributorAsBytes || distributorAsBytes.length === 0) {
        throw new Error(`El distribuidor con ID '${wallet}' no existe.`);
      }
      return distributorAsBytes.toString();
    } catch (error) {
      throw new Error(`Error al consultar el distribuidor con ID '${wallet}': ${error}`);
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
   * Actualiza la información de un distribuidor existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet del distribuidor a actualizar.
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

    const distributorAsBytes = await ctx.stub.getState(this.getDistributorKey(wallet));
    if (!distributorAsBytes || distributorAsBytes.length === 0) {
      throw new Error(`El distribuidor con ID '${wallet}' no existe.`);
    }

    const distributor: Distributor = JSON.parse(distributorAsBytes.toString());

    distributor.name = name;
    distributor.address = address;
    distributor.phone = phone;
    distributor.email = email;
    distributor.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(this.getDistributorKey(wallet), Buffer.from(JSON.stringify(distributor)));
    console.log(`Distribuidor '${wallet}' actualizado por '${signer}'.`);
  }

  /**
   * Elimina un distribuidor existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet El wallet del distribuidor a eliminar.
   */
  @Transaction()
  public async deleteDistributor(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<void> {
    const clientIdentity: ClientIdentity = ctx.clientIdentity;
    const invokingMSP = clientIdentity.getMSPID();
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const distributorAsBytes = await ctx.stub.getState(this.getDistributorKey(wallet));
    if (!distributorAsBytes || distributorAsBytes.length === 0) {
      throw new Error(`El distribuidor con ID '${wallet}' no existe.`);
    }

    await ctx.stub.deleteState(this.getDistributorKey(wallet));
    console.log(`Distribuidor '${wallet}' eliminado por '${signer}'.`);
  }

}
