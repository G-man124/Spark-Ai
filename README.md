# Spark AI

Spark AI is a browser-based conversational assistant that runs open text-generation models locally with Hugging Face Transformers.js and WebGPU/WASM support.

It includes an animated interface, model selection, streaming responses, conversation controls, microphone input, and browser text-to-speech.

## Features

- Multiple selectable instruction-tuned models
- Streaming text generation
- First-use model download with progress feedback
- WebGPU acceleration when available, with fallback browser execution
- Voice input using the Web Speech API
- Text-to-speech for Spark's greeting
- Clear conversation and stop-generation controls
- Responsive desktop and mobile interface

## Available models

| Name | Model | Recommended device |
| --- | --- | --- |
| Helium 1.0 | `HuggingFaceTB/SmolLM2-360M-Instruct` | WebGPU or fallback |
| Nova 1.0 | `onnx-community/Qwen2.5-0.5B-Instruct` | WebGPU or fallback |
| Nova 1.1 | `onnx-community/Llama-3.2-1B-Instruct-ONNX` | WebGPU required |
| Nova 2.0 | `onnx-community/EXAONE-3.5-2.4B-Instruct` | WebGPU required |

Models are downloaded from Hugging Face on first use and remain in the browser cache. Model availability and download size vary by model and browser.

## Running locally

Spark uses Vite for local development and production builds.

### Prerequisites

- A current version of Node.js
- A modern browser

### Start the development server

```bash
npm install
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

### Create a production build

```bash
npm run build
npm run preview
```

The production build is generated in the `dist/` directory.

## Browser requirements

- JavaScript must be enabled.
- Model loading requires an internet connection on first use.
- Nova 1.1 and Nova 2.0 require a browser with WebGPU support.
- Other models can use WebGPU when it is available and fall back to browser-supported execution otherwise.
- Microphone input requires browser support and permission for microphone access.
- Text-to-speech availability depends on the browser and installed voices.

A Chromium-based browser with WebGPU enabled is recommended for larger models.

## Project structure

```text
.
├── index.html          # Application markup and chat logic
├── public/
│   └── favicon.gif     # Spark mascot and favicon
├── src/
│   ├── speak.js        # Speech recognition handling
│   ├── styles.css      # Application styles
│   └── voice.js        # Speech synthesis helper
├── package.json        # Vite scripts and project metadata
└── README.md
```

## How it works

Spark sends the current conversation to a Transformers.js text-generation pipeline. The selected model is loaded in the browser, and generated text is streamed into the chat.

Conversation history is stored only in the current page session and is cleared when the page reloads or the **Clear** button is selected.

## Privacy

Spark processes generated conversations in the browser. The application does not maintain a server-side conversation database, but downloaded models may be cached by the browser and the model files are retrieved from Hugging Face.

## Author

Created by [Grayson Ogus](https://github.com/G-man124).

## License

No license has been specified for this repository. All rights remain with the repository author unless a license is added.
