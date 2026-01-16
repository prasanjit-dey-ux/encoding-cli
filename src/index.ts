#!/usr/bin/env bun
import { convert } from "./convert";
import type { EncodingType } from "./types";

// \x1b[35m is Purple/Magenta, \x1b[1m is Bold, \x1b[0m is Reset
const purpleBanner = `\x1b[35m\x1b[1m
  ███████╗███╗   ██╗ ██████╗ ██████╗ ██████╗ ███████╗██████╗ 
  ██╔════╝████╗  ██║██╔════╝██╔═══██╗██╔══██╗██╔════╝██╔══██╗
  █████╗  ██╔██╗ ██║██║     ██║   ██║██║  ██║█████╗  ██████╔╝
  ██╔══╝  ██║╚██╗██║██║     ██║   ██║██║  ██║██╔══╝  ██╔══██╗
  ███████╗██║ ╚████║╚██████╗╚██████╔╝██████╔╝███████╗██║  ██║
  ╚══════╝╚═╝  ╚═══╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝
             ██████╗██╗     ██╗
            ██╔════╝██║     ██║
            ██║     ██║     ██║
            ██║     ██║     ██║
            ╚██████╗███████╗██║
             ╚═════╝╚══════╝╚═╝
\x1b[0m`;

async function main() {
  while (true) {
    console.clear();
    console.log(purpleBanner);
    console.log("  \x1b[35m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m");
    console.log("    Interactive Encoder | Type 'exit' to quit");
    console.log("  \x1b[35m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m\n");

    // 1. Ask for the Format
    const typeInput = prompt("  [STEP 1] Choose Format (text, hex, base64, base58):");
    
    if (!typeInput || typeInput.toLowerCase() === "exit") {
      console.log("\n Goodbye!");
      break;
    }

    const cleanType = typeInput.trim().toLowerCase();

    // 2. Ask for the Value
    const valueInput = prompt(`  [STEP 2] Enter the ${cleanType} value:`);
    
    if (valueInput === null || valueInput.toLowerCase() === "exit") {
      console.log("\n Goodbye!");
      break;
    }

    // 3. Process and Show Results
    try {
      const result = convert(cleanType as EncodingType, valueInput.trim());

      console.log("\n  \x1b[32m✔ SUCCESSFUL CONVERSION\x1b[0m");

      console.log(`  │ \x1b[1mBytes\x1b[0m  : [${result.bytes.join(", ")}]`);
      console.log(`  │ \x1b[1mHex\x1b[0m    : ${result.hex}`);
      console.log(`  │ \x1b[1mBase64\x1b[0m : ${result.base64}`);
      console.log(`  │ \x1b[1mBase58\x1b[0m : ${result.base58}`);
      console.log(`  │ \x1b[1mText\x1b[0m   : ${result.text ?? "(Invalid UTF-8)"}`);

    } catch (e: any) {
      console.log(`\n  \x1b[31m✘ ERROR: ${e.message}\x1b[0m\n`);
    }

    // 4. Wait for user to read before clearing
    prompt("  Press Enter to continue...");
  }
}

main();