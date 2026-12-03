# ⚡ Spark AI

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Spark AI** is a browser-based conversational assistant that runs open instruction-tuned language models locally using [Transformers.js](https://huggingface.co/docs/transformers.js), WebGPU, or WebAssembly fallbacks.

The project is built with plain HTML, CSS, JavaScript, and Vite—no backend or API key is required.

## Features

- 💬 Streaming chat responses
- 🤖 Multiple selectable language models
- ⚡ WebGPU acceleration when supported
- 🔄 Automatic fallback to browser-compatible execution
- 🎙️ Microphone input through the Web Speech API
- 🔊 Text-to-speech greeting and spoken UI support
- 📥 First-use model download progress
- 🛑 Stop and clear conversation controls
- 📱 Responsive animated interface
- 🔒 In-browser conversations with no server-side database

## Available models

| Name | Hugging Face model | Recommended device |
| --- | --- | --- |
| Helium 1.0 | [`HuggingFaceTB/SmolLM2-360M-Instruct`](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct) | WebGPU or fallback |
| Nova 1.0 | [`onnx-community/Qwen2.5-0.5B-Instruct`](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) | WebGPU or fallback |
| Nova 1.1 | [`onnx-community/Llama-3.2-1B-Instruct-ONNX`](https://huggingface.co/onnx-community/Llama-3.2-1B-Instruct-ONNX) | WebGPU required |
| Nova 2.0 | [`onnx-community/EXAONE-3.5-2.4B-Instruct`](https://huggingface.co/onnx-community/EXAONE-3.5-2.4B-Instruct) | WebGPU required |

Models are downloaded on first use and cached by the browser. Download sizes and availability depend on the model and browser.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- A modern browser
- Internet access for downloading models on first use

### Installation

```bash
git clone https://github.com/G-man124/Spark-Ai.git
cd Spark-Ai
npm install
```

### Development

```bash
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The optimized production files are generated in `dist/`.

## Browser requirements

- JavaScript must be enabled.
- WebGPU is recommended for the best performance.
- Nova 1.1 and Nova 2.0 require WebGPU support.
- Helium 1.0 and Nova 1.0 can use WebGPU or the browser fallback.
- Microphone input requires a compatible browser and microphone permission.
- Voice synthesis depends on browser support and installed system voices.
- A Chromium-based browser with WebGPU enabled is recommended for larger models.

> Model downloads and generation run through the browser. Spark does not require API credentials or a server-side inference service.

## Project structure

```text
.
├── index.html          # Application markup and conversation logic
├── public/
│   └── favicon.gif     # Spark mascot and favicon
├── src/
│   ├── speak.js        # Web Speech API microphone input
│   ├── styles.css      # Interface styles and responsive layout
│   └── voice.js        # Browser text-to-speech helper
├── package.json        # Vite scripts and project metadata
├── LICENSE             # MIT License
└── README.md
```

## How it works

1. Spark loads the selected Transformers.js model from Hugging Face.
2. Your conversation is passed to the text-generation pipeline.
3. Responses are streamed into the chat interface as tokens are generated.
4. The model and the most recent conversation exchanges remain in browser memory for the session.
5. Reloading the page or selecting **Clear** resets the conversation.

## Privacy

Spark has no server-side conversation database. Conversations are handled in the browser, and downloaded model files may remain in the browser cache. A model provider or browser may receive network requests needed to download model resources.

Do not enter sensitive information or secrets into an AI chat if you would prefer not to share that information through network or browser processes.

## Contributing

Contributions are welcome. You can:

- Report bugs or unexpected model behavior
- Suggest accessible UI improvements
- Add support for additional browser-compatible models
- Improve documentation or performance

Please open an issue before starting substantial changes.

## Author

Created by [Grayson Ogus](https://github.com/G-man124).

## License

This project is licensed under the [MIT License](LICENSE).