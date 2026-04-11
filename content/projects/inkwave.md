# inkwave
> AI-powered audiobook platform with realtime voice synthesis, LLM chat, and a custom web player.

**Live**: [inkwave.ikieguy.online](https://inkwave.ikieguy.online)
**Repo**: [Ikieguy-Softwaree/inkwave](https://github.com/Ikieguy-Softwaree/inkwave)

## Overview

InkWave turns written text into an audiobook experience: upload or paste a book, have it narrated by high-quality AI voices, and listen through a bespoke web player that remembers your place across devices. Readers can also *chat with the book* — asking questions about characters, plot, or context — powered by an LLM backend.

Built end-to-end on a single TypeScript stack, with a real TTS pipeline (no sine-wave demos) and a player UI tuned for long-form listening.

## Tech Stack

- **Frontend**: React + Vite, custom audiobook player, responsive UI
- **Backend**: Node/TypeScript API server
- **LLM**: Gemini / OpenAI (used for chat with the book)
- **TTS**: Real-voice synthesis providers (ElevenLabs / Cartesia class)
- **Audio**: WebSocket streaming with resumable playback state
- **Auth**: JWT-based sessions
- **Deploy**: [inkwave.ikieguy.online](https://inkwave.ikieguy.online)

## Key Features

- **Long-form TTS narration** with natural voices and chapter-level controls
- **Custom audiobook player**: play/pause, seek, speed, sleep timer, per-book position sync
- **Chat with the book**: ask plot, character, or thematic questions via an LLM over the full text
- **Library**: upload, organize, and revisit books across sessions
- **Resumable playback**: close the tab and pick up where you left off
- **Mobile-friendly** player page, kept intentionally minimal

## Status

**Live in production.** Actively maintained — new features land directly on `inkwave.ikieguy.online` after each iteration.

## Architecture Notes

- LLM providers are used for all user conversations (not just narration)
- Player page design is intentionally stable — no surface-level restyling planned
- Auto-deploys to `inkwave.ikieguy.online` after every change
