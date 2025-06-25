import { Context } from "fabric-contract-api";
import { ethers } from "ethers";

const SUPER_MASTER_SIGNER = "0x23997E1562faB0815C9Bb15f06D48fD7079273D0";

export const verifySignature = async (message: string, signature: string, signer: string): Promise<boolean> => {
  const messageHash = ethers.hashMessage(message);
  const recoveredAddress = ethers.recoverAddress(messageHash, signature);
  return recoveredAddress.toLowerCase() === signer.toLowerCase();
}

export const signedByAdmin = async (ctx: Context, signer: string, message: string, signature: string): Promise<boolean> => {
  return new Promise(async (resolve, reject) => {
    const messageHash = ethers.hashMessage(message);
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    if (recoveredAddress.toLowerCase() === signer.toLowerCase()) {
      if (signer.toLowerCase() === SUPER_MASTER_SIGNER.toLowerCase()) {
        resolve(true);
      } else {
        const startKey = 'admin:';
        const endKey = 'admin:~';
  
        const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
  
        let isAdmin = false;
        let result = await resultsIterator.next();
  
        while (!result.done) {
          const adminString = Buffer.from(result.value.value.toString()).toString('utf8');
          try {
            const admin = JSON.parse(adminString);
            if (admin.wallet.toLowerCase() === signer.toLowerCase()) { 
              isAdmin = true;
              break;
            }
          } catch (error) {
            console.log(`Error parsing admin: ${error}`);
            isAdmin = false;
            break;
          }
          result = await resultsIterator.next();
        }
  
        await resultsIterator.close();
  
        resolve(isAdmin);
      }
    } else {
      console.log('La firma no es válida');
      resolve(false);
    }
  })
}

export const signedByProducer = async (ctx: Context, message: string, signature: string, signer: string): Promise<boolean> => {
  return new Promise(async (resolve, reject) => {
    const messageHash = ethers.hashMessage(message);
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    if (recoveredAddress.toLowerCase() === signer.toLowerCase()) {
      if (signer.toLowerCase() === SUPER_MASTER_SIGNER.toLowerCase()) {
        resolve(true);
      } else {
        const startKey = 'producer:';
        const endKey = 'producer:~';
  
        const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
  
        let isProducer = false;
        let result = await resultsIterator.next();
  
        while (!result.done) {
          const producerString = Buffer.from(result.value.value.toString()).toString('utf8');
          try {
            const producer = JSON.parse(producerString);
            if (producer.wallet.toLowerCase() === signer.toLowerCase()) { 
              isProducer = true;
              break;
            }
          } catch (error) {
            console.log(`Error parsing producer: ${error}`);
            isProducer = false;
            break;
          }
          result = await resultsIterator.next();
        }
  
        await resultsIterator.close();
  
        resolve(isProducer);
      }
    } else {
      console.log('La firma no es válida');
      resolve(false);
    }
  })
}