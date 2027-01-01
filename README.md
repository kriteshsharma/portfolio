# Kritesh Sharma — Staff Engineer (Cloud Operations) & SRE Portfolio

A high-craft, infrastructure-inspired interactive portfolio built with **React 19, TypeScript, Vite 5, Tailwind CSS, and Three.js**.

## Quick Start (WSL / Ubuntu 24.04)

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (Ctrl+C cleanly stops the server)
./run.sh start

# 3. Typecheck and create production build
./run.sh build

# 4. Preview production build locally
./run.sh preview

# 5. Clean build artifacts
./run.sh clean
```

## Architecture & Highlights

- **Tech Stack:** Vite 5 + React 19 + TypeScript + Tailwind CSS 3 + Three.js + `@lucasmarkes/hairline` + Lucide React
- **Resume Management:** Hosted via Google Drive (`PROFILE.resumeUrl` in `src/data/portfolio.ts`, overridable via `VITE_RESUME_URL`) — update the file via Google Drive *Manage versions* with zero redeploys and no personal phone number in git history.
- **Security:** Strict Content-Security-Policy on production preview, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, Base64-obfuscated contact email, and `localhost`-only dev binding.
- **Deployment:** Automated GitHub Pages deployment via `.github/workflows/deploy.yml` on push to `main`.
