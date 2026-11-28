import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    // manifest: scripts/prerender.mjs looks up the separate intro boot chunk and injects it before the React bundle
    manifest: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        // tiny early entry: starts the MONOLITH intro without waiting for React (src/hero/boot.ts)
        boot: 'src/hero/boot.ts',
      },
    },
  },
  server: { port: 5173, strictPort: true },
});
