# Culinary

Modern AI cooking assistant built with `Next.js 16`, `Bun`, `Vercel AI SDK`, and `Gemini`.

Ask for recipes, ingredient substitutions, healthier alternatives, or practical cooking tips in a conversational chat UI.

## Features

- Streaming AI chat powered by `Gemini`
- Tone modes: `Casual` and `Formal`
- Diet filters: `Normal`, `Vegetarian`, `Vegan`, `Low Carb`
- Recipe-friendly Markdown rendering with styled tables and tips
- Warm culinary UI with recipe cards and iMessage-style bubbles
- Quick-start command buttons on empty state
- Auto-scroll to latest message
- Animated typing indicator while AI responds
- Clear chat with one click
- Dark mode with `next-themes`
- Responsive design for mobile and desktop
- Error handling with dismissible banner

## Tech Stack

- `Next.js 16.2.6`
- `React 19`
- `Bun`
- `Tailwind CSS v4`
- `Vercel AI SDK`
- `@ai-sdk/google`
- `react-markdown`
- `remark-gfm`
- `motion`
- `shadcn/ui`
- `zod`

## Getting Started

### 1. Install dependencies

```bash
bun install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and set your Gemini API key:

```bash
cp .env.example .env.local
```

Required variable:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Run the development server

```bash
bun dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
bun dev
bun run build
bun run lint
```

## Demo Scenarios

Use these prompts for screenshots or walkthroughs:

```text
I have eggs, tempeh, and onion. What can I cook?
Give me a healthier version of fried rice.
Quick dinner recipe under 30 minutes.
Tips for crispy fried chicken that stays crunchy.
```

## Notes

- `.env.local` is ignored and should never be committed.
- The chat history sent to the model is capped to the latest 20 messages.
- The app uses a Gemini fallback chain when rate limits happen.

## Deployment

Deploy to `Vercel` and add the same `GEMINI_API_KEY` in the project environment settings.

Recommended final checks before deployment:

```bash
bun run lint
bun run build
```
