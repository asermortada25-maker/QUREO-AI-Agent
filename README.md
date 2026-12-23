# QUREO AI Agent

An early-stage educational WhatsApp assistant concept for supporting students learning Python, JavaScript, and Financial Literacy.

## Current status

This repository is a starter implementation. It includes:
- An Express server and health-check endpoint.
- Meta WhatsApp webhook verification.
- A webhook receiver with optional request-signature validation.
- An environment-variable template that contains no real credentials.

It does **not** yet include a complete AI tutoring workflow, student progress database, or production deployment.

## Requirements

- Node.js 20 or later
- A Meta WhatsApp Business Platform app for live WhatsApp integration

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your own values locally.
3. Start the server:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000` to check the health endpoint.

## Environment variables

See `.env.example`. Never commit `.env`, access tokens, app secrets, or passwords.

## Roadmap

- Add the educational subject menu.
- Connect an AI response service with safe, age-appropriate learning support.
- Add SQLite-based progress tracking.
- Add tests, logging, and deployment configuration.

## Project reach

The project is in early development and does not yet have public users or published usage statistics.
