# SKAi — Smart Knowledge & Action Intelligence

Full-stack AI web app built with Next.js, Tailwind, MongoDB, NextAuth, and OpenAI.

## Features
- Email/password + Google authentication (NextAuth)
- User profile setup (skills, budget, goals, time availability, halal mode, language)
- AI goal analysis endpoint using OpenAI
- Daily task generation endpoint using OpenAI
- Income dashboard with line chart
- AI resource library
- English + Urdu UI support
- Mobile responsive layout
- Islamic/Halal mode toggle
- Deployable on Vercel

## Run locally
1. Install packages:
   ```bash
   npm install
   ```
2. Add environment variables from `.env.example` to `.env.local`.
3. Start development server:
   ```bash
   npm run dev
   ```

## Deploy to Vercel
- Import this repository in Vercel.
- Set environment variables in Vercel project settings.
- Build command: `npm run build`
- Output: Next.js default
