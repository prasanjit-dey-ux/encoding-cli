export const hexToBytes = (hex: string) : Uint8Array => {
  if (hex.length % 2 !== 0) throw new Error("Invalid hex length");

  return new Uint8Array(
    hex.match(/.{1,2}/g)!.map(b => parseInt(b, 16))
  );
};

export const bytesToHex =  (bytes : Uint8Array): string =>
  [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");

