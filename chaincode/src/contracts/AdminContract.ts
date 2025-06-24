import { Context, Contract, Info, Returns, Transaction } from 'fabric-contract-api';
import { ChaincodeStub, ClientIdentity } from 'fabric-shim';
import { Administrator } from './models/models';

@Info({ title: 'AdminContract', description: 'Contrato inteligente para la gestión de los administradores' })
export class AdminContract extends Contract {

    constructor() {
        super('AdminContract');
    }

    @Transaction()
    public async InitLedger(ctx: Context): Promise<void> {
      const admins: Administrator[] = [
        {
          wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0"
        },
        {
          wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D1"
        },
        {
          wallet: "0x23997E1562faB0815C9Bb15f06D48fD7079273D2"
        }
      ];

      for (const admin of admins) {
        await ctx.stub.putState(this.getAdminKey(admin.wallet), Buffer.from(JSON.stringify(admin)));
      }

      console.log('El ledger de administradores ha sido inicializado.');
    }

    // --- Funciones para el Administrador ---

    private getAdminKey(wallet: string): string {
        return `admin:${wallet}`;
    }

    /**
     * Registra un nuevo administrador en el sistema.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet La wallet del administrador.
     */
    @Transaction()
    public async createAdministrator(ctx: Context, wallet: string): Promise<void> {
        const invokingMSP = ctx.clientIdentity.getMSPID();

        const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
        if (administratorAsBytes.length > 0) {
            throw new Error(`El administrador con wallet '${wallet}' ya existe.`);
        }

        const newAdministrator: Administrator = {
            wallet
        };

        await ctx.stub.putState(this.getAdminKey(wallet), Buffer.from(JSON.stringify(newAdministrator)));
        console.log(`Administrador '${wallet}' registrado por '${invokingMSP}'.`);
    }

    /**
     * Obtiene los datos de un administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet El wallet del administrador.
     * @returns Los datos del administrador en formato JSON.
     */
    @Transaction()
    public async getAdministrator(ctx: Context, wallet: string): Promise<string> {
        const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
        if (!administratorAsBytes || administratorAsBytes.length === 0) {
            throw new Error(`El administrador con wallet '${wallet}' no existe.`);
        }
        return administratorAsBytes.toString();
    }

    /**
     * Obtiene todos los administradores registrados.
     * @param ctx El contexto de la transacción.
     * @returns Un array de administradores.
     */
    @Transaction()
    public async getAllAdministrators(ctx: Context): Promise<Administrator[]> { 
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
     * @param wallet La wallet del administrador.
     */
    @Transaction()
    public async updateAdministrator(ctx: Context, wallet: string): Promise<void> {
        const invokingMSP = ctx.clientIdentity.getMSPID();

        const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
        if (!administratorAsBytes || administratorAsBytes.length === 0) {
            throw new Error(`El administrador con wallet '${wallet}' no existe.`);
        }

        const administrator: Administrator = JSON.parse(administratorAsBytes.toString());
        administrator.wallet = wallet;

        await ctx.stub.putState(this.getAdminKey(wallet), Buffer.from(JSON.stringify(administrator)));
        console.log(`Administrador '${wallet}' actualizado por '${invokingMSP}'.`);
    }

    /**
     * Elimina un administrador del sistema.
     * Solo puede ser invocada por un Administrador.
     * @param ctx El contexto de la transacción.
     * @param wallet El wallet del administrador.
     */
    @Transaction()
    public async deleteAdministrator(ctx: Context, wallet: string): Promise<void> {
      const invokingMSP = ctx.clientIdentity.getMSPID();

      const administratorAsBytes = await ctx.stub.getState(this.getAdminKey(wallet));
      if (!administratorAsBytes || administratorAsBytes.length === 0) {
          throw new Error(`El administrador con wallet '${wallet}' no existe.`);
      }

      await ctx.stub.deleteState(this.getAdminKey(wallet));
      console.log(`Administrador '${wallet}' eliminado por '${invokingMSP}'.`);
    }
}