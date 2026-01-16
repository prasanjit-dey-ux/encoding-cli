import bs58 from "bs58";

export const base58ToBytes = (b58: string): Uint8Array =>
  bs58.decode(b58);

export const bytesToBase58 = (bytes: Uint8Array) : string =>
  bs58.encode(bytes);

 
