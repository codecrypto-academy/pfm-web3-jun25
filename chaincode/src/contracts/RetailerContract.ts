import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { Retailer } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'RetailerContract', description: 'Contrato inteligente para la gestión de minoristas' })
export class RetailerContract extends Contract {

  constructor() {
    super('RetailerContract');
  }

  // Formatear el key para el minorista
  private getRetailerKey(wallet: string): string {
    return `retailer:${wallet}`;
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
    const retailers: Retailer[] = [
      {
        signer: signer,
        wallet: "0x1234567890123456789012345678901234567890",
        name: "Supermercado Central",
        address: "Plaza Mayor 100, Ciudad Central",
        phone: "+1-555-0201",
        email: "info@supermercadocentral.com",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        wallet: "0x2345678901234567890123456789012345678901",
        name: "Tienda del Norte",
        address: "Centro Comercial Norte 200, Ciudad Norte",
        phone: "+1-555-0202",
        email: "ventas@tiendadelnorte.com",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        wallet: "0x3456789012345678901234567890123456789012",
        name: "Mercado del Sur",
        address: "Mercado Municipal 300, Ciudad Sur",
        phone: "+1-555-0203",
        email: "contacto@mercadodelsur.com",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      }
    ]

    for (const retailer of retailers) {
      const retailerKey = this.getRetailerKey(retailer.wallet);
      await ctx.stub.putState(retailerKey, Buffer.from(JSON.stringify(retailer)));
    }

    console.log('El ledger de minoristas ha sido inicializado.');
  }

  // --- Funciones para los Minoristas ---

  /**
   * Registra un nuevo minorista.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del minorista.
   * @param name El nombre del minorista.
   * @param address La dirección del minorista.
   * @param phone El teléfono del minorista.
   * @param email El email del minorista.
   */
  @Transaction()
  public async createRetailer(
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

    const retailerKey = this.getRetailerKey(wallet);
    const retailerJSON = await ctx.stub.getState(retailerKey);
    if (retailerJSON.length > 0) {
      throw new Error(`El minorista con wallet '${wallet}' ya existe.`);
    }

    const timestamp = ctx.stub.getTxTimestamp().seconds.toNumber();
    const newRetailer: Retailer = {
      signer: signer,
      wallet: wallet,
      name: name,
      address: address,
      phone: phone,
      email: email,
      creationDate: new Date(timestamp * 1000).toISOString(),
      updatedAt: new Date(timestamp * 1000).toISOString(),
    };

    await ctx.stub.putState(retailerKey, Buffer.from(JSON.stringify(newRetailer)));
    console.log(`Minorista '${name}' registrado por '${signer}'.`);
  }

  /**
   * Consulta un minorista específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o minorista.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del minorista.
   */
  @Transaction()
  public async getRetailer(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === wallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      const retailerKey = this.getRetailerKey(wallet);
      const retailerAsBytes = await ctx.stub.getState(retailerKey);
      if (!retailerAsBytes || retailerAsBytes.length === 0) {
        throw new Error(`El minorista con wallet '${wallet}' no existe.`);
      }
      return retailerAsBytes.toString();
    } catch (error) {
      throw new Error(`Error al consultar el minorista: ${error}`);
    }
  }

  /**
   * Obtiene todos los minoristas registrados.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de minoristas.
   */
  @Transaction()
  public async getAllRetailers(ctx: Context, signer: string, message: string, signature: string): Promise<Retailer[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'retailer:';
    const endKey = 'retailer:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: Retailer[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const retailerString = Buffer.from(result.value.value.toString()).toString('utf8');
      let retailer: Retailer;
      try {
        retailer = JSON.parse(retailerString);
        allResults.push(retailer);
      } catch (error) {
        console.log(`Error parsing retailer: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Actualiza un minorista existente.
   * Solo puede ser invocada por un Administrador o el minorista mismo.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o minorista.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del minorista.
   * @param name El nuevo nombre del minorista.
   * @param address La nueva dirección del minorista.
   * @param phone El nuevo teléfono del minorista.
   * @param email El nuevo email del minorista.
   */
  @Transaction()
  public async updateRetailer(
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

    const retailerKey = this.getRetailerKey(wallet);
    const retailerAsBytes = await ctx.stub.getState(retailerKey);
    if (!retailerAsBytes || retailerAsBytes.length === 0) {
      throw new Error(`El minorista con wallet '${wallet}' no existe.`);
    }

    const retailer: Retailer = JSON.parse(retailerAsBytes.toString());

    retailer.name = name;
    retailer.address = address;
    retailer.phone = phone;
    retailer.email = email;
    retailer.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(retailerKey, Buffer.from(JSON.stringify(retailer)));
    console.log(`Minorista '${wallet}' actualizado por '${signer}'.`);
  }

  /**
   * Elimina un minorista existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del minorista.
   */
  @Transaction()
  public async deleteRetailer(ctx: Context, signer: string, message: string, signature: string, wallet: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const retailerKey = this.getRetailerKey(wallet);
    const retailerAsBytes = await ctx.stub.getState(retailerKey);
    if (!retailerAsBytes || retailerAsBytes.length === 0) {
      throw new Error(`El minorista con wallet '${wallet}' no existe.`);
    }

    await ctx.stub.deleteState(retailerKey);
    console.log(`Minorista '${wallet}' eliminado por '${signer}'.`);
  }

} 