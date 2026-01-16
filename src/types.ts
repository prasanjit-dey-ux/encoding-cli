export type EncodingType = "text" | "hex" | "base64" | "base58";

export interface ConversionResult {
  bytes: Uint8Array;
  hex: string;
  base64: string;
  base58: string;
  text: string | null;
}

