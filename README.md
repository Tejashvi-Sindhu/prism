<div align="center">

# PRISM
### Multimodal AI Assistant

**One intelligent workspace for text, images, audio and documents.**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini-4285F4)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

[Overview](#overview) · [Features](#key-features) · [Architecture](#system-architecture) · [Setup](#getting-started) · [Testing](#testing-and-evaluation)

</div>

> **Repository status:** Documentation and configuration preview. Backend, frontend and test source files are pending upload. The current repository cannot run independently.

## Overview

Prism is a lightweight multimodal AI assistant designed to bring conversational AI, computer vision, document intelligence and speech processing into a unified workspace. Rather than requiring separate applications for each input modality, Prism is designed around a Gemini-powered backend with a React interface and persistent conversation history.

The project explores practical integration of large language models, semantic retrieval, multimodal processing and full-stack AI engineering. Its intended design uses cloud inference instead of requiring large local model downloads.

## Problem statement

Information is distributed across documents, images, recordings and text. Traditional text-only assistants require users to manually convert these inputs before analysis. Prism addresses this fragmentation by providing a common interface for processing and querying different media types.

## Key features

The following capabilities are described in the original project documentation; implementation has not been independently inspected in this repository.

| Capability | Description |
| --- | --- |
| Conversational AI | Streamed responses through configurable Gemini models |
| Computer vision | Image understanding, generative labels and OCR |
| Document intelligence | Text extraction from PDF, DOCX and TXT files |
| Audio intelligence | Audio transcription and WAV speech synthesis |
| Semantic search | Caption-based image retrieval and text embeddings |
| Conversation memory | Persistent history using SQLite |
| Evaluation | Lexical relevance and groundedness indicators |

## System architecture

```mermaid
flowchart TD
    U[User] --> UI[React / TypeScript interface]
    UI --> API[FastAPI service]
    API --> P[Multimodal processing]
    P --> D[Document extraction]
    P --> G[Gemini API: chat, vision and audio]
    API --> E[Embedding and semantic retrieval]
    E --> G
    API --> S[(SQLite history)]
    API --> V[Response evaluation]
    API --> UI
```

*Conceptual architecture based on the supplied project documentation.*

### Processing workflow

1. The user submits a prompt or supported media file.
2. The backend processes the input according to its modality.
3. Relevant text or media is submitted to the configured Gemini service.
4. The application returns the generated response or retrieval result.
5. Conversation history and evaluation information support subsequent interaction.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Recharts |
| Backend | Python 3.12, FastAPI, Uvicorn, Pydantic |
| AI | Gemini API, configurable embedding and speech models |
| Document processing | PyMuPDF, python-docx |
| Data and authentication | SQLite, SQLAlchemy, Argon2 |
| Testing | pytest, Playwright |
| Deployment configuration | Docker, Docker Compose |

## Use cases

- Research and education: extract and discuss information from documents.
- Productivity: analyze screenshots and summarize text.
- Accessibility: convert speech to text and responses to audio.
- Knowledge discovery: retrieve images using semantic descriptions.
- AI engineering: explore multimodal API integration and response evaluation.

## Project structure

The intended source layout from the original documentation is:

```text
prism/
├── backend/          # Python application (pending)
├── frontend/         # React application (pending)
│   └── src/
├── tests/            # Automated tests (pending)
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## Getting started

These instructions apply after the complete application source is added.

### Prerequisites

- Python 3.12 (64-bit)
- Node.js 22 for rebuilding the frontend
- A valid Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Environment configuration

Copy the example environment file to .env locally and set GEMINI_API_KEY to your own key. Model IDs and output limits are configurable. Never commit the populated .env file.

### Install dependencies

```bash
python -m venv .venv
python -m pip install -r requirements.txt
npm ci
npm run build
```

Activate the virtual environment before installing dependencies. The original Windows distribution provides START.cmd for launching the service at http://127.0.0.1:8000. Those launcher and application files are not currently present in this repository.

## Testing and evaluation

The supplied historical verification report records four passing pytest tests covering missing credentials, mocked multimodal API workflows, quota errors, authentication and invalid files. Gemini requests were mocked. No new tests have been executed for this repository preview.

Live model behavior, Windows startup, actual memory consumption, browser behavior and free-tier eligibility remain unverified.

## Security and limitations

- Keep API credentials outside version control.
- Selected user content is sent to Google; avoid uploading sensitive information.
- API availability, pricing and quotas depend on the configured Google project.
- Image classification is generative, not calibrated.
- Image retrieval uses captions rather than native visual embeddings.
- Evaluation relevance and groundedness are lexical proxies, not guarantees of factual accuracy.

## Roadmap

- [ ] Add complete backend and frontend source.
- [ ] Restore automated test suites and run CI.
- [ ] Verify live multimodal workflows.
- [ ] Add authentic application screenshots and deployment documentation.

## Author

**Tejashvi Sindhu**  
AI/ML Engineering Portfolio

[GitHub profile](https://github.com/Tejashvi-Sindhu)

