# AI Proposal Generator

A modern, lightweight web application that generates professional proposals from any URL using AI. Built with Next.js, TypeScript, and Tailwind CSS with a beautiful Glassmorphism + Monochrome design.

## Features

- ✨ **AI-Powered Proposal Generation** - Input any URL and get an AI-generated proposal
- 📝 **Customizable Prompts** - Modify the AI prompt to control proposal generation
- 🎨 **Modern Design** - Beautiful Glassmorphism UI with Monochrome color scheme
- ⚡ **Fast & Lightweight** - Built with Next.js for optimal performance
- 🚀 **Ready for Deployment** - Deploy to Vercel with zero configuration
- 📱 **Responsive** - Works seamlessly on desktop and mobile

## Tech Stack

- **Framework**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS with custom Glassmorphism components
- **AI API**: OpenRouter (Haiku 4.5 model)
- **Hosting**: Optimized for Vercel deployment
- **URL Parsing**: Cheerio for content extraction

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenRouter API key ([get one here](https://openrouter.ai/keys))

### Installation

1. Clone or extract this repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory and add your OpenRouter API key:

```
OPENROUTER_API_KEY=your_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

1. **Input**: User enters a URL and selects proposal length (short, medium, long)
2. **Processing**: App fetches content, extracts main content, and sends to AI
3. **Generation**: OpenRouter's Haiku 4.5 model generates a professional proposal
4. **Output**: Display proposal with copy/download options

## Deploying to Vercel

### Easiest Way: Vercel Git Integration

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/new)
3. Import your repository
4. Add environment variable: `OPENROUTER_API_KEY`
5. Deploy!

### Manual Deployment

```bash
npm install -g vercel
vercel
```

Add `OPENROUTER_API_KEY` in Vercel dashboard → Settings → Environment Variables

## Development

```bash
npm run dev      # Run dev server
npm run build    # Build for production
npm start        # Run production build locally
```

## Project Structure

```
proposal-generator/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       ├── fetch-content/    # URL fetching endpoint
│       └── generate-proposal # AI generation endpoint
├── components/
│   ├── InputSection.tsx      # URL input form
│   ├── ProposalPreview.tsx   # Proposal display
│   └── PromptCustomizer.tsx  # Prompt editor
├── lib/
│   ├── urlFetcher.ts        # URL extraction
│   └── openrouter.ts        # AI API client
└── .env.local               # Environment variables
```

## License

MIT
