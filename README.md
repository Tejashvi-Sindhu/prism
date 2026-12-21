# Prism | Multimodal AI Assistant

> A lightweight Gemini-powered assistant for text, images, audio and documents.

![Python](https://img.shields.io/badge/Python-3.12-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-backend-009688)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)

## Repository status

Documentation and configuration preview. Application source code and test suites are pending upload; this repository is not yet runnable.

## Project capabilities

The supplied project documentation describes streamed chat, visual question answering, generative image labels, OCR, PDF/DOCX/TXT extraction, audio transcription, WAV speech synthesis, caption-based semantic image search, text embeddings, SQLite conversation history and evaluation.

## Architecture

```mermaid
flowchart LR
  U[User] --> F[React and TypeScript UI]
  F --> B[FastAPI backend]
  B --> G[Gemini API]
  B --> D[(SQLite)]
```

## Technology stack

Python, FastAPI, React, TypeScript, Vite, Tailwind CSS, SQLite, SQLAlchemy, Gemini API, PyMuPDF, Docker and Playwright.

## Setup (once source is available)

Use Python 3.12 and Node.js 22. Install Python dependencies from requirements.txt, configure a local .env using .env.example, then run npm ci and npm run build. The original Windows distribution uses START.cmd and serves the application at http://127.0.0.1:8000.

Obtain your own API key at https://aistudio.google.com/apikey. Model availability and free-tier quotas vary. Never commit credentials or sensitive documents.

## Evaluation and limitations

The supplied historical test report records four passing pytest tests with mocked Gemini requests. Live API calls, Windows startup, memory usage and browser behavior were not verified. Image classification is generative rather than calibrated; evaluation uses lexical proxies and image search uses captions rather than native visual embeddings.

## Author

Tejashvi Sindhu
