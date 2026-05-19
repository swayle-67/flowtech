# Flow Tech Plumbing

A React + Vite + TypeScript + Tailwind CSS website.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Building for Production

```bash
npm run build
```

Output goes to `dist/`. Preview it with:

```bash
npm run preview
```

## Deploying to Vercel

### Option A – Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. Vercel will auto-detect Vite and set `npm run build` / `dist` automatically.

### Option B – GitHub Integration (recommended)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel detects Vite automatically — no extra config needed.
4. Click **Deploy**.

The `vercel.json` in this project handles SPA client-side routing and sets long-term cache headers for hashed assets.

## Environment Variables

Copy `.env.example` to `.env.local` for local development.  
On Vercel, add variables under **Project → Settings → Environment Variables**.
