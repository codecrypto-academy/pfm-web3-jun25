import { ethers } from "ethers";

export const verifySignature = async (message: string, signature: string, wallet: string): Promise<boolean> => {
  const messageHash = ethers.hashMessage(message);
  const recoveredAddress = ethers.recoverAddress(messageHash, signature);
  return recoveredAddress.toLowerCase() === wallet.toLowerCase();
}