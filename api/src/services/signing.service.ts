import { ethers, Wallet } from "ethers";

export const signMessage = async (message: string, privateKey: string): Promise<Object> => {
  return new Promise(async (resolve, reject) => {
    // const privateKey = process.env.PRIVATE_KEY || "";
    const wallet = new Wallet(privateKey);
    const signature = await wallet.signMessage(message);
    resolve({
        wallet: wallet.address, 
        message: message,
        signature: signature
      });
  });
};

