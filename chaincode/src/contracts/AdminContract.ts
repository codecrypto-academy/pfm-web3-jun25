import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { Administrator } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'AdminContract', description: 'Contrato inteligente para la gestión de los administradores' })
export class AdminContract extends Contract {

  constructor() {
    super('AdminContract');
  }

  // Formatear el key para el administrador
  private getAdminKey(wallet: string): string {
    return `admin:${wallet}`;
  }

  @Transaction()
  public async InitLedger(ctx: Context, signer: string, message: string, signature: string): Promise<void> {

    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    // Inicializar el ledger
    const admins: Administrator[] = [
      {
        signer: signer,
        wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
        name: "Administrador 1",
        email: "admin1@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString()
      },
      {
        signer: signer,
        wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D1",
        name: "Administrador 2",
        email: "admin2@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString()
      },
      {
        signer: signer,
        wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D2",
        name: "Administrador 3",
        email: "admin3@example.com",
        creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
        updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString()
      }
    ];

    for (const admin of admins) {
      await ctx.stub.putState(this.getAdminKey(admin.wallet), Buffer.from(JSON.stringify(admin)));
    }

    console.log('El ledger de administradores ha sido inicializado.');
  }

  // --- Funciones para el Administrador ---

  /**
   * Registra un nuevo administrador en el sistema.
   * Solo puede ser invocada por un Administrador o el Super Master.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del administrador.
   * @param name El nombre del administrador.
   * @param email El email del administrador.
   */
  @Transaction()
  public async createAdministrator(ctx: Context, signer: string, message: string, signature: string, wallet: string, name: string, email: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
    if (administratorAsBytes.length > 0) {
      throw new Error(`El administrador con wallet '${wallet}' ya existe.`);
    }

    const newAdministrator: Administrator = {
      signer,
      wallet,
      name,
      email,
      creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString()
    };

    await ctx.stub.putState(this.getAdminKey(wallet), Buffer.from(JSON.stringify(newAdministrator)));
    console.log(`Administrador '${wallet}' registrado por '${signer}'.`);
  }

  /**
   * Obtiene los datos de un administrador.
   * @param ctx El contexto de la transacción.
   * @param wallet El wallet del administrador.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Los datos del administrador en formato JSON.
   */
  @Transaction()
  public async getAdministrator(ctx: Context, wallet: string, signer: string, message: string, signature: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
    if (!administratorAsBytes || administratorAsBytes.length === 0) {
      throw new Error(`El administrador con wallet '${wallet}' no existe.`);
    }
    return administratorAsBytes.toString();
  }

  /**
   * Obtiene todos los administradores registrados.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de administradores.
   */
  @Transaction()
  public async getAllAdministrators(ctx: Context, signer: string, message: string, signature: string): Promise<Administrator[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'admin:';
    const endKey = 'admin:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);

    const allResults: Administrator[] = [];
    let result = await resultsIterator.next();

    while (!result.done) {
      const adminString = Buffer.from(result.value.value.toString()).toString('utf8');
      let admin: Administrator;
      try {
        admin = JSON.parse(adminString);
        allResults.push(admin);
      } catch (error) {
        console.log(`Error parsing admin: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();

    return allResults;
  }

  /**
   * Actualiza los datos de un administrador.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param wallet La wallet del administrador.
   * @param name El nombre del administrador.
   * @param email El email del administrador.
   */
  @Transaction()
  public async updateAdministrator(ctx: Context, signer: string, message: string, signature: string, wallet: string, name: string, email: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
    if (!administratorAsBytes || administratorAsBytes.length === 0) {
      throw new Error(`El administrador con wallet '${wallet}' no existe.`);
    }

    const administrator: Administrator = JSON.parse(administratorAsBytes.toString());
    
    administrator.signer = signer;
    administrator.name = name;
    administrator.email = email;
    administrator.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(this.getAdminKey(wallet), Buffer.from(JSON.stringify(administrator)));
    console.log(`Administrador '${wallet}' actualizado por '${signer}'.`);
  }

  /**
   * Elimina un administrador del sistema.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param wallet El wallet del administrador.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   */
  @Transaction()
  public async deleteAdministrator(ctx: Context, wallet: string, signer: string, message: string, signature: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }
    const invokingMSP = ctx.clientIdentity.getMSPID();

    const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
    if (!administratorAsBytes || administratorAsBytes.length === 0) {
      throw new Error(`El administrador con wallet '${wallet}' no existe.`);
    }

    await ctx.stub.deleteState(this.getAdminKey(wallet));
    console.log(`Administrador '${wallet}' eliminado por '${invokingMSP}'.`);
  }
}