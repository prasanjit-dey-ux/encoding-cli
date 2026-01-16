# Encoder

A lightweight CLI for converting data between Text, Hex, Base64, and Base58. Built with Bun and TypeScript.

## 🛠 Features
- **Interactive**: Step-by-step prompts for format and value.
- **Multi-format**: Convert once, see all encodings simultaneously.
- **Fast**: Runs natively on the Bun runtime.

## 🚀 Getting Started

**Run locally:**
```bash
bun dev

Install as a global command:

chmod +x src/index.ts

sudo ln -s $(pwd)/src/index.ts /usr/local/bin/encoder

Now just run encoder from any directory.

```

📂 Project Structure
src/encoders/ - Logic for each encoding type.

src/convert.ts - Main conversion engine.

src/index.ts - Interactive CLI loop.

MIT