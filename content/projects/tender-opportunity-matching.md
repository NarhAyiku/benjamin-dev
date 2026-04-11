# tender-opportunity-matching
> AI-powered swipe-based discovery for government & enterprise tender opportunities.

## Overview

A matchmaking app for tenders: instead of scrolling through thousands of opportunity listings, users swipe through AI-scored cards that surface the tenders most relevant to their company profile, capabilities, and past bid history.

Built to compress the "find a tender worth bidding on" loop from hours of manual search into a few minutes of swiping.

## Tech Stack

- **Frontend**: JavaScript (SPA, mobile-first)
- **Matching**: LLM-assisted relevance scoring over tender metadata and company profile
- **Data**: Scraped / ingested tender feeds normalized into a common schema

## Key Features

- Tinder-style card UI — swipe right to shortlist, left to dismiss
- AI scoring pipeline that weighs sector, geography, contract size, and historical fit
- Shortlist view with one-click export to your bid-team workflow
- Persistent user profile so the model improves with every swipe

## Status

Prototype — exploring the UX and the scoring model before investing in a production ingestion pipeline.

## Links

- GitHub: https://github.com/NarhAyiku/tender-opportunity-matching
