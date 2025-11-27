<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1bGbS6W7fMD7MhBcs2Amcs7WYrn4WzfJ8

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a `.env.local` file (see `.env.example` for reference) and set the `GEMINI_API_KEY` to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Vercel

This project is configured for easy deployment on Vercel.

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/seomaster)

### Manual Deployment

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository in [Vercel](https://vercel.com/new)
3. Add your environment variable:
   - Go to Project Settings → Environment Variables
   - Add `GEMINI_API_KEY` with your Gemini API key value
4. Deploy!

The project will automatically:
- Detect Vite framework
- Run `npm install` and `npm run build`
- Serve the static files from the `dist` directory
- Handle client-side routing for your SPA
