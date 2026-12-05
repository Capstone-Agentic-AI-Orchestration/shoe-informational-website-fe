import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  // The backend address for src/api.ts: VITE_API_URL from .env or the environment.
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), tailwindcss()],
    define: { __API_URL__: JSON.stringify(env.VITE_API_URL ?? '') },
    server: {
      port: 5173,
      // Fail rather than silently taking the next port, so the URL printed
      // is the URL that works.
      strictPort: true
    },
    build: {
      outDir: 'dist'
    }
  };
});
