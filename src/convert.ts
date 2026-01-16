import type { EncodingType, ConversionResult } from "./types";

import { textToBytes, bytesToText} from "./encoders/text";
import { hexToBytes, bytesToHex} from "./encoders/hex";
import { base64ToBytes, bytesToBase64 } from "./encoders/base64";
import { base58ToBytes, bytesToBase58 } from "./encoders/base58";

export function convert(type: EncodingType, value: string): ConversionResult {
    let bytes: Uint8Array;

    switch (type) {
        case "text":
            bytes = textToBytes(value);
            break;
        case "hex":
            bytes = hexToBytes(value);
            break;
        case "base64":
            bytes = base64ToBytes(value);
            break;
        case "base58":
            bytes = base58ToBytes(value);
            break;
        default:
            throw new Error("Unsupported input type");
    }

    return {
        bytes,
        hex: bytesToHex(bytes),
        base64: bytesToBase64(bytes),
        base58: bytesToBase58(bytes),
        text: bytesToText(bytes)
    };
}