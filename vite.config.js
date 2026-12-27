import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor';
          if (id.includes('/recharts/') || id.includes('/d3-')) return 'chart-vendor';
          if (id.includes('/lucide-react/')) return 'icon-vendor';
        },
      },
    },
  },
});

