export const textToBytes = (text: string) : Uint8Array =>
  new TextEncoder().encode(text);

export const bytesToText = (bytes: Uint8Array) : string | null => {
  try {
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
};

 
