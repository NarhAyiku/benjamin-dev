# MDCS Manuscript Digitization
> Turns photos of old Ghanaian books into text you can edit.

## Overview

MDCS stands for Manuscript Digitization and Comparison System. You photograph the pages of a manuscript or a printed book, and an AI vision model reads them. You check the text beside each photo, then download the result.

It has two parts:

- **Manuscript Workspace:** read handwritten pages, correct them, and compare them with a published edition.
- **E-Book Studio:** photograph a printed book and get back a formatted Word or PDF copy.

## Key Features

- **Ghanaian languages:** Asante Twi, Fante, Ewe, Ga, Dagbani, Nzema and more. Letters such as Ɔ, Ɛ and Ŋ are kept, not turned into English ones.
- **You have the last word:** suggested repairs for torn or missing text stay out of the final copy until you accept them.
- **No guesses saved:** if a reading fails, the page is left unread.
- **Page order check:** finds pages that are out of order and loose sheets that belong elsewhere in the book.

## Tech Stack

- **App:** Python and Streamlit
- **Page reading:** OpenAI, with Claude and Gemini as backups
- **Images and documents:** OpenCV, Pillow, python-docx and ReportLab
- **Sign-in and cloud reading:** Supabase, Postgres, S3-compatible storage and Modal

## Status

The hosted version is offline for now. The code is public, and you can run it on your own computer.

## Links

- GitHub: https://github.com/NarhAyiku/MDCS---Manuscript-Digitization-and-Comparison-System
