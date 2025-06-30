import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { TransferToFactory } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'TransferToFactoryContract', description: 'Contrato inteligente para la gestión de las transferencias de productores a fábricas' })
export class TransferToFactoryContract extends Contract {

  constructor() {
    super('TransferToFactoryContract');
  }

  // Formatear el key para la transferencia
  private getTransferKey(producerWallet: string, factoryWallet: string, timestamp: string): string {
    return `trFactory:${producerWallet}:${factoryWallet}:${timestamp}`;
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
    // Timestamp específico para 26/05/2025 a las 12:00:00 (UTC)
    const timestampExample = new Date("2025-06-26T09:15:00Z").getTime() / 1000; // 26/06/2025 12:00:00 UTC
    const timestampExample2 = new Date("2025-06-26T10:15:00Z").getTime() / 1000; // 26/06/2025 12:00:00 UTC
    const transfers: TransferToFactory[] = [
      {
        signer: signer,
        producerWallet: "0x1234567890123456789012345678901234567890",
        factoryWallet: "0x4567890123456789012345678901234567890123",
        quantity: 100,
        unit: "kg",
        creationDate: new Date(timestampExample * 1000).toISOString(),
        updatedAt: new Date(timestampExample * 1000).toISOString(),
      },
      {
        signer: signer,
        producerWallet: "0x2345678901234567890123456789012345678901",
        factoryWallet: "0x5678901234567890123456789012345678901234",
        quantity: 150,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        producerWallet: "0x3456789012345678901234567890123456789012",
        factoryWallet: "0x6789012345678901234567890123456789012345",
        quantity: 200,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        producerWallet: "0x1234567890123456789012345678901234567890",
        factoryWallet: "0x4567890123456789012345678901234567890123",
        quantity: 125,
        unit: "kg",
        creationDate: new Date(timestampExample2 * 1000).toISOString(),
        updatedAt: new Date(timestampExample2 * 1000).toISOString(),
      }
    ]

    for (const transfer of transfers) {
      const transferKey = this.getTransferKey(transfer.producerWallet, transfer.factoryWallet, timestamp.toString());
      await ctx.stub.putState(transferKey, Buffer.from(JSON.stringify(transfer)));
    }

    console.log('El ledger de transferencias a fábricas ha sido inicializado.');
  }

  // --- Funciones para las Transferencias ---

  /**
   * Registra una nueva transferencia de productor a fábrica.
   * Solo puede ser invocada por un Administrador o el propio productor.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador o productor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param producerWallet La wallet del productor.
   * @param factoryWallet La wallet de la fábrica.
   * @param quantity La cantidad transferida.
   * @param unit La unidad de medida.
   */
  @Transaction()
  public async createTransfer(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    producerWallet: string,
    factoryWallet: string,
    quantity: string,
    unit: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === producerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const timestamp = ctx.stub.getTxTimestamp().seconds.toNumber();
    const transferKey = this.getTransferKey(producerWallet, factoryWallet, timestamp.toString());

    const transferJSON = await ctx.stub.getState(transferKey);
    if (transferJSON.length > 0) {
      throw new Error(`La transferencia con key '${transferKey}' ya existe.`);
    }

    const newTransfer: TransferToFactory = {
      signer: signer,
      producerWallet: producerWallet,
      factoryWallet: factoryWallet,
      quantity: parseFloat(quantity),
      unit: unit,
      creationDate: new Date(timestamp * 1000).toISOString(),
      updatedAt: new Date(timestamp * 1000).toISOString(),
    };

    await ctx.stub.putState(transferKey, Buffer.from(JSON.stringify(newTransfer)));
    console.log(`Transferencia de '${producerWallet}' a '${factoryWallet}' registrada por '${signer}'.`);
  }

  /**
   * Consulta todas las transferencias entre un productor y una fábrica específicos.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o productor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param producerWallet La wallet del productor.
   * @param factoryWallet La wallet de la fábrica.
   */
  @Transaction()
  public async getTransfersByProducerAndFactory(ctx: Context, signer: string, message: string, signature: string, producerWallet: string, factoryWallet: string): Promise<TransferToFactory[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === producerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      const startKey = `trFactory:${producerWallet}:${factoryWallet}:`;
      const endKey = `trFactory:${producerWallet}:${factoryWallet}:~`;

      const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
      const allResults: TransferToFactory[] = [];
      let result = await resultsIterator.next();
      
      while (!result.done) {
        const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
        let transfer: TransferToFactory;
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
    } catch (error) {
      throw new Error(`Error al consultar las transferencias: ${error}`);
    }
  }

  /**
   * Consulta todas las transferencias entre un productor y una fábrica específicos para un día determinado.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o productor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param producerWallet La wallet del productor.
   * @param factoryWallet La wallet de la fábrica.
   * @param date La fecha en formato ISO string (YYYY-MM-DD).
   */
  @Transaction()
  public async getTransfersByProducerFactoryAndDay(ctx: Context, signer: string, message: string, signature: string, producerWallet: string, factoryWallet: string, date: string): Promise<TransferToFactory[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === producerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    try {
      // Validar formato de fecha
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(date)) {
        throw new Error('Formato de fecha inválido. Use YYYY-MM-DD');
      }

      const startKey = `trFactory:${producerWallet}:${factoryWallet}:`;
      const endKey = `trFactory:${producerWallet}:${factoryWallet}:~`;

      const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
      const allResults: TransferToFactory[] = [];
      let result = await resultsIterator.next();
      
      while (!result.done) {
        const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
        let transfer: TransferToFactory;
        try {
          transfer = JSON.parse(transferString);
          
          // Filtrar por fecha
          const transferDate = new Date(transfer.creationDate);
          const transferDateString = transferDate.toISOString().split('T')[0]; // Obtener solo YYYY-MM-DD
          
          if (transferDateString === date) {
            allResults.push(transfer);
          }
        } catch (error) {
          console.log(`Error parsing transfer: ${error}`);
        }
        result = await resultsIterator.next();
      }

      await resultsIterator.close();
      return allResults;
    } catch (error) {
      throw new Error(`Error al consultar las transferencias: ${error}`);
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
  public async getAllTransfers(ctx: Context, signer: string, message: string, signature: string): Promise<TransferToFactory[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'trFactory:';
    const endKey = 'trFactory:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: TransferToFactory[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
      let transfer: TransferToFactory;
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
   * Obtiene todas las transferencias de un productor específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o productor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param producerWallet La wallet del productor.
   * @returns Un array de transferencias del productor.
   */
  @Transaction()
  public async getTransfersByProducer(ctx: Context, signer: string, message: string, signature: string, producerWallet: string): Promise<TransferToFactory[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === producerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const startKey = `trFactory:${producerWallet}:`;
    const endKey = `trFactory:${producerWallet}:~`;

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: TransferToFactory[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
      let transfer: TransferToFactory;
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
   * Obtiene todas las transferencias a una fábrica específica.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o fábrica.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param factoryWallet La wallet de la fábrica.
   * @returns Un array de transferencias a la fábrica.
   */
  @Transaction()
  public async getTransfersByFactory(ctx: Context, signer: string, message: string, signature: string, factoryWallet: string): Promise<TransferToFactory[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === factoryWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'trFactory:';
    const endKey = 'trFactory:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: TransferToFactory[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const transferString = Buffer.from(result.value.value.toString()).toString('utf8');
      let transfer: TransferToFactory;
      try {
        transfer = JSON.parse(transferString);
        if (transfer.factoryWallet.toLowerCase() === factoryWallet.toLowerCase()) {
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
   * Solo puede ser invocada por un Administrador o el productor original.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o productor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param producerWallet La wallet del productor.
   * @param factoryWallet La wallet de la fábrica.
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
    producerWallet: string,
    factoryWallet: string,
    timestamp: string,
    quantity: string,
    unit: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === producerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const transferKey = this.getTransferKey(producerWallet, factoryWallet, timestamp);
    const transferAsBytes = await ctx.stub.getState(transferKey);
    if (!transferAsBytes || transferAsBytes.length === 0) {
      throw new Error(`La transferencia con key '${transferKey}' no existe.`);
    }

    const transfer: TransferToFactory = JSON.parse(transferAsBytes.toString());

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
   * @param producerWallet La wallet del productor.
   * @param factoryWallet La wallet de la fábrica.
   * @param timestamp El timestamp de la transferencia.
   */
  @Transaction()
  public async deleteTransfer(ctx: Context, signer: string, message: string, signature: string, producerWallet: string, factoryWallet: string, timestamp: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const transferKey = this.getTransferKey(producerWallet, factoryWallet, timestamp);
    const transferAsBytes = await ctx.stub.getState(transferKey);
    if (!transferAsBytes || transferAsBytes.length === 0) {
      throw new Error(`La transferencia con key '${transferKey}' no existe.`);
    }

    await ctx.stub.deleteState(transferKey);
    console.log(`Transferencia '${transferKey}' eliminada por '${signer}'.`);
  }

} 