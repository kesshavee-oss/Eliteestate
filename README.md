# EliteEstates India - Luxury Real Estate

A curated collection of the most prestigious properties across India.

## Deployment to Vercel

To deploy this application to Vercel, follow these steps:

1. **Push to GitHub**: Upload your code to a GitHub repository.
2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com).
   - Click "Add New" -> "Project".
   - Import your GitHub repository.
3. **Configure Project**:
   - **Framework Preset**: Vite (should be auto-detected).
   - **Build Command**: `npm run build`.
   - **Output Directory**: `dist`.
4. **Deploy**: Click "Deploy".

### Client-Side Routing
The `vercel.json` file is included to handle client-side routing (Single Page Application) by rewriting all requests to `index.html`.

## Local Development

```bash
npm install
npm run dev
```

## Tech Stack
- React 19
- Vite
- Tailwind CSS
- Lucide React
- Framer Motion
- Google Gemini API (for AI features)
