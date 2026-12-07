import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' || process.env.VERCEL ? '/' : '/portfolio-fenix/',
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: [
      'workspace-mpuoq7tt-b1ad95ab2fc92362.v0.build',
      'sb-yxlts16ji7uj.vercel.run',
    ],
  },
}));
