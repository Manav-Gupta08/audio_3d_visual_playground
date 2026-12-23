import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Three.js alone is larger than the default warning threshold.
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        // Libraries change far less often than scenes, so cache them apart.
        manualChunks: (id) => {
          // Named first: otherwise React would be pulled into a scene chunk and
          // the landing page would have to download the whole renderer to start.
          if (/node_modules\/(react|react-dom|scheduler|zustand)\/|vite\/preload-helper/.test(id)) {
            return 'react';
          }
          if (/node_modules\/three\//.test(id)) return 'three';
          if (/node_modules\/(@react-three|postprocessing)\//.test(id)) return 'scene-runtime';
          return undefined;
        },
      },
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});
