# **App Name**: Offline Whisperer

## Core Features:

- Project Setup: Initialize Next.js project with TypeScript, Web App Manifest, and Service Worker for offline functionality.
- Offline Caching: Precache Whisper WASM and TTS model files during service worker installation.
- Local STT: Stream microphone input to a Web Worker for live speech transcription using Whisper WASM.
- LLM Integration: Send the final transcript from Whisper to OpenAI Chat Completion, functioning as a tool for further question answering. Note that access to OpenAI requires an active internet connection.
- Local TTS: Synthesize OpenAI Chat Completion output locally using a cached TTS model in a Web Worker.
- Automated Pipeline: Trigger the STT -> LLM -> TTS pipeline automatically upon detecting the end of speech.
- Latency Monitoring: Display STT, API, and TTS latencies, target < 1.2s on good networks. Play the generated audio immediately upon completion.

## Style Guidelines:

- Primary color: Soft blue (#89B6FF), evoking a sense of calmness and focus suitable for voice interactions. The blue hints at advanced technology without being intimidating.
- Background color: Very light blue (#F0F8FF). The extremely desaturated variant of the primary offers a pleasant, readable surface.
- Accent color: Light purple (#D0A2F7), for a touch of sophistication; will be used for UI elements.
- Body and headline font: 'PT Sans', a humanist sans-serif with a balance of modernity and approachability, suitable for both headlines and longer transcript text.
- Code font: 'Source Code Pro' for displaying the logged latency timings.
- Simple, geometric icons for indicating recording status, playback, and settings.
- Subtle loading animations to indicate processing states without distracting from the core functionality.