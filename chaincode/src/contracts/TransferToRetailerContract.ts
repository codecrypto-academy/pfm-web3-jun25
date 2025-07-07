import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { TransferToRetailer } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'TransferToRetailerContract', description: 'Contrato inteligente para la gestión de las transferencias de distribuidores a minoristas' })
export class TransferToRetailerContract extends Contract {

  constructor() {
    super('TransferToRetailerContract');
  }

  // Formatear el key para la transferencia
  private getTransferKey(distributorWallet: string, retailerWallet: string, productId: string, timestamp: string): string {
    return `trRetailer:${distributorWallet}:${retailerWallet}:${productId}:${timestamp}`;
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
    const transfers: TransferToRetailer[] = [
      {
        signer: signer,
        distributorWallet: "0x7890123456789012345678901234567890123456",
        retailerWallet: "0x1234567890123456789012345678901234567890",
        productId: "PROD-001",
        quantity: 10,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        distributorWallet: "0x8901234567890123456789012345678901234567",
        retailerWallet: "0x2345678901234567890123456789012345678901",
        productId: "PROD-002",
        quantity: 15,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        distributorWallet: "0x9012345678901234567890123456789012345678",
        retailerWallet: "0x3456789012345678901234567890123456789012",
        productId: "PROD-003",
        quantity: 20,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      }
    ]

    for (const transfer of transfers) {
      const transferKey = this.getTransferKey(transfer.distributorWallet, transfer.retailerWallet, transfer.productId, timestamp.toString());
      await ctx.stub.putState(transferKey, Buffer.from(JSON.stringify(transfer)));
    }

    console.log('El ledger de transferencias a minoristas ha sido inicializado.');
  }

  // --- Funciones para las Transferencias ---

  /**
   * Registra una nueva transferencia de distribuidor a minorista.
   * Solo puede ser invocada por un Administrador o el Distribuidor.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador o distribuidor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param distributorWallet La wallet del distribuidor.
   * @param retailerWallet La wallet del minorista.
   * @param productId El ID del producto.
   * @param quantity La cantidad transferida.
   * @param unit La unidad de medida.
   */
  @Transaction()
  public async createTransfer(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    distributorWallet: string,
    retailerWallet: string,
    productId: string,
    quantity: string,
    unit: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === distributorWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const timestamp = ctx.stub.getTxTimestamp().seconds.toNumber();
    const transferKey = this.getTransferKey(distributorWallet, retailerWallet, productId, timestamp.toString());

    const transferJSON = await ctx.stub.getState(transferKey);
    if (transferJSON.length > 0) {
      throw new Error(`La transferencia con key '${transferKey}' ya existe.`);
    }

    const newTransfer: TransferToRetailer = {
      signer: signer,
      distributorWallet: distributorWallet,
      retailerWallet: retailerWallet,
      productId: productId,
      quantity: parseFloat(quantity),
      unit: unit,
      creationDate: new Date(timestamp * 1000).toISOString(),
      updatedAt: new Date(timestamp * 1000).toISOString(),
    };

    await ctx.stub.putState(transferKey, Buffer.from(JSON.stringify(newTransfer)));
    console.log(`Transferencia de '${distributorWallet}' a '${retailerWallet}' registrada por '${signer}'.`);
  }

  /**
   * Consulta una transferencia específica.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o distribuidor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param distributorWallet La wallet del distribuidor.
   * @param retailerWallet La wallet del minorista.
   * @param productId El ID del producto.
   * @param timestamp El timestamp de la transferencia.
   */
  @Transaction()
  public async getTransfer(ctx: Context, signer: string, message: string, signature: string, distributorWallet: string, retailerWallet: string, productId: string, timestamp: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === distributorWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      const transferKey = this.getTransferKey(distributorWallet, retailerWallet, productId, timestamp);
      const transferAsBytes = await ctx.stub.getState(transferKey);
      if (!transferAsBytes || transferAsBytes.length === 0) {
        throw new Error(`La transferencia con key '${transferKey}' no existe.`);
      }
      return transferAsBytes.toString();
    } catch (error) {
      throw new Error(`Error al consultar la transferencia: ${error}`);
    }
  }

  /**
   * Obtiene todas las transferencias registradas.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de transferencias.
   */
  @Transaction()
  public async getAllTransfers(ctx: Context, signer: string, message: string, signature: string): Promise<TransferToRetailer[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'trRetailer:';
    const endKey = 'trRetailer:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: TransferToRetailer[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
      let transfer: TransferToRetailer;
      try {
        transfer = JSON.parse(transferString);
        allResults.push(transfer);
      } catch (error) {
        console.log(`Error parsing transfer: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Obtiene todas las transferencias de un distribuidor específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o distribuidor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param distributorWallet La wallet del distribuidor.
   * @returns Un array de transferencias del distribuidor.
   */
  @Transaction()
  public async getTransfersByDistributor(ctx: Context, signer: string, message: string, signature: string, distributorWallet: string): Promise<TransferToRetailer[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === distributorWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const startKey = `trRetailer:${distributorWallet}:`;
    const endKey = `trRetailer:${distributorWallet}:~`;

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: TransferToRetailer[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
      let transfer: TransferToRetailer;
      try {
        transfer = JSON.parse(transferString);
        allResults.push(transfer);
      } catch (error) {
        console.log(`Error parsing transfer: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Obtiene todas las transferencias a un minorista específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o minorista.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param retailerWallet La wallet del minorista.
   * @returns Un array de transferencias al minorista.
   */
  @Transaction()
  public async getTransfersByRetailer(ctx: Context, signer: string, message: string, signature: string, retailerWallet: string): Promise<TransferToRetailer[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === retailerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'trRetailer:';
    const endKey = 'trRetailer:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: TransferToRetailer[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
      let transfer: TransferToRetailer;
      try {
        transfer = JSON.parse(transferString);
        if (transfer.retailerWallet.toLowerCase() === retailerWallet.toLowerCase()) {
          allResults.push(transfer);
        }
      } catch (error) {
        console.log(`Error parsing transfer: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Actualiza una transferencia existente.
   * Solo puede ser invocada por un Administrador o el distribuidor original.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o distribuidor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param distributorWallet La wallet del distribuidor.
   * @param retailerWallet La wallet del minorista.
   * @param productId El ID del producto.
   * @param timestamp El timestamp de la transferencia.
   * @param quantity La nueva cantidad.
   * @param unit La nueva unidad de medida.
   */
  @Transaction()
  public async updateTransfer(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    distributorWallet: string,
    retailerWallet: string,
    productId: string,
    timestamp: string,
    quantity: string,
    unit: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === distributorWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const transferKey = this.getTransferKey(distributorWallet, retailerWallet, productId, timestamp);
    const transferAsBytes = await ctx.stub.getState(transferKey);
    if (!transferAsBytes || transferAsBytes.length === 0) {
      throw new Error(`La transferencia con key '${transferKey}' no existe.`);
    }

    const transfer: TransferToRetailer = JSON.parse(transferAsBytes.toString());

    transfer.quantity = parseFloat(quantity);
    transfer.unit = unit;
    transfer.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(transferKey, Buffer.from(JSON.stringify(transfer)));
    console.log(`Transferencia '${transferKey}' actualizada por '${signer}'.`);
  }

  /**
   * Elimina una transferencia existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param distributorWallet La wallet del distribuidor.
   * @param retailerWallet La wallet del minorista.
   * @param productId El ID del producto.
   * @param timestamp El timestamp de la transferencia.
   */
  @Transaction()
  public async deleteTransfer(ctx: Context, signer: string, message: string, signature: string, distributorWallet: string, retailerWallet: string, productId: string, timestamp: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const transferKey = this.getTransferKey(distributorWallet, retailerWallet, productId, timestamp);
    const transferAsBytes = await ctx.stub.getState(transferKey);
    if (!transferAsBytes || transferAsBytes.length === 0) {
      throw new Error(`La transferencia con key '${transferKey}' no existe.`);
    }

    await ctx.stub.deleteState(transferKey);
    console.log(`Transferencia '${transferKey}' eliminada por '${signer}'.`);
  }

} 