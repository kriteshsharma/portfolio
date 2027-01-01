import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Strict production CSP (applied to production preview and recommended for prod reverse proxy).
// Note: Vite's local dev server injects styles via inline <style> tags and HMR via WebSockets,
// so strict script-src/style-src CSP is enforced on the built production bundle (preview/prod).
const PROD_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const COMMON_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    headers: {
      ...COMMON_SECURITY_HEADERS,
    },
  },
  preview: {
    host: 'localhost',
    port: 4173,
    headers: {
      ...COMMON_SECURITY_HEADERS,
      'Content-Security-Policy': PROD_CSP,
    },
  },
});
