import { Context } from "fabric-contract-api";
import { ethers } from "ethers";
import { config } from "../../config/environment";

const SUPER_MASTER_SIGNER = config.SUPER_MASTER_SIGNER;

export const verifySignature = async (message: string, signer: string, signature: string): Promise<boolean> => {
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

export const signedByProducer = async (ctx: Context, signer: string,  message: string, signature: string): Promise<boolean> => {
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

export const signedByFactory = async (ctx: Context, signer: string, message: string, signature: string): Promise<boolean> => {
  return new Promise(async (resolve, reject) => {
    const messageHash = ethers.hashMessage(message);
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    if (recoveredAddress.toLowerCase() === signer.toLowerCase()) {
      if (signer.toLowerCase() === SUPER_MASTER_SIGNER.toLowerCase()) {
        resolve(true);
      } else {
        const startKey = 'factory:';
        const endKey = 'factory:~';
  
        const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
  
        let isFactory = false;
        let result = await resultsIterator.next();
  
        while (!result.done) {
          const factoryString = Buffer.from(result.value.value.toString()).toString('utf8');
          try {
            const factory = JSON.parse(factoryString);
            if (factory.wallet.toLowerCase() === signer.toLowerCase()) { 
              isFactory = true;
              break;
            }
          } catch (error) {
            console.log(`Error parsing factory: ${error}`);
            isFactory = false;
            break;
          }
          result = await resultsIterator.next();
        }
  
        await resultsIterator.close();
  
        resolve(isFactory);
      }
    } else {
      console.log('La firma no es válida');
      resolve(false);
    }
  })
}

export const signedByDistributor = async (ctx: Context, signer: string, message: string, signature: string): Promise<boolean> => {
  return new Promise(async (resolve, reject) => {
    const messageHash = ethers.hashMessage(message);
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    if (recoveredAddress.toLowerCase() === signer.toLowerCase()) {
      if (signer.toLowerCase() === SUPER_MASTER_SIGNER.toLowerCase()) {
        resolve(true);
      } else {
        const startKey = 'distributor:';
        const endKey = 'distributor:~';
  
        const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
  
        let isDistributor = false;
        let result = await resultsIterator.next();
  
        while (!result.done) {
          const distributorString = Buffer.from(result.value.value.toString()).toString('utf8');
          try {
            const distributor = JSON.parse(distributorString);
            if (distributor.wallet.toLowerCase() === signer.toLowerCase()) { 
              isDistributor = true;
              break;
            }
          } catch (error) {
            console.log(`Error parsing distributor: ${error}`);
            isDistributor = false;
            break;
          }
          result = await resultsIterator.next();
        }
  
        await resultsIterator.close();
  
        resolve(isDistributor);
      }
    } else {
      console.log('La firma no es válida');
      resolve(false);
    }
  })
}

