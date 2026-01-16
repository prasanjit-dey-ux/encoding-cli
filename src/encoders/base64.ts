export const base64ToBytes = (b64: string): Uint8Array =>
  Uint8Array.from(buffer.from(bs64, "base64"));

export const bytesToBase64 = (bytes: Uint8Array) : string =>
  Buffer.from(bytes).toString("base64");

 
