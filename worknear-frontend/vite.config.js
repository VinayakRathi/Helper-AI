import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiBaseUrl = env.VITE_API_URL || '';
  const apiTarget = apiBaseUrl.replace(/\/api$/, '');

  return {
    plugins: [react()],
    resolve: {
      alias: {
        // @ maps to src/ — use in imports: import X from '@/components/...'
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          // Split vendor chunks for better caching
          manualChunks: {
            vendor:  ['react', 'react-dom', 'react-router-dom'],
            mui:     ['@mui/material', '@mui/icons-material'],
            forms:   ['react-hook-form', 'zod', '@hookform/resolvers'],
          },
        },
      },
    },
  };
});
