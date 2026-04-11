# Loadpro
> Fastify + React voice AI platform for outbound sales campaigns, lead management, and live WebRTC calls.

**Live**: [loadpro.ikieguy.online](https://loadpro.ikieguy.online)
**Repo**: [Ikieguy-Softwaree/Loadpro](https://github.com/Ikieguy-Softwaree/Loadpro)

## Overview

Loadpro is a voice-AI platform for businesses that run outbound call campaigns — think AI sales agents, lead qualifiers, appointment schedulers, and customer support bots, all managed from a single dashboard. Users build assistants, attach them to campaigns, and watch live calls stream in with full transcripts, recordings, and analytics.

The core of the system is a realtime voice pipeline (STT → LLM → TTS) that powers both browser-based demo calls and production telephony.

## Tech Stack

- **Backend**: Fastify + TypeScript, Prisma ORM, PostgreSQL
- **Frontend**: React + Vite, Tailwind, shadcn/ui
- **Realtime**: WebSocket audio streaming at `WS /api/calls/web`, WebRTC for in-browser calls
- **Voice pipeline**: STT → LLM → TTS with provider adapters (OpenAI, Deepgram, ElevenLabs, Cartesia, Google, Anthropic)
- **Auth**: Dual — API key (`load_...`) and JWT, both organization-scoped
- **Deploy**: [loadpro.ikieguy.online](https://loadpro.ikieguy.online)

## Key Features

- **Assistants**: configure sales agents, customer support, appointment schedulers, lead qualifiers, payment reminders, and survey agents
- **Campaigns**: attach assistants to contact lists, run outbound campaigns at scale
- **Lead management**: intake, qualification, and routing with full per-lead history
- **Live calls**: browser-based demo calls via WebRTC plus production telephony integration
- **Streaming pipeline with barge-in**: sub-250ms interruption latency on `processStreamingPipelineTurn()`
- **Webhooks & call logs**: every turn recorded, transcribed, and replayable
- **Squads & voice cloning**: multi-agent handoffs and custom voice identities
- **Voice provider parity**: drop-in swap between OpenAI, Deepgram, ElevenLabs, Cartesia, Google, and Anthropic

## Status

**Phases 1–2 complete, phases 3–5 scaffolded.** Streaming pipeline with barge-in is live, lead management and call logs are in production, and the WebRTC demo-call flow runs end-to-end with real browser speech synthesis.

## Architecture Notes

- All resources are organization-scoped — both API key auth and JWT auth populate `organizationId` on the request
- Call FK constraints require `assistantId: undefined` for demo/inline calls (not a demo sentinel)
- Greetings are client-initiated via `send_initial_greeting` to avoid pushing audio before the client's `AudioContext` is running
- Mic is gated by a `greetingPendingRef` until the greeting completes, eliminating false barge-in events from VAD noise during synthesis
