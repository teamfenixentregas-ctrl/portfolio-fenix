import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],

  base: command === 'serve' || process.env.VERCEL
    ? '/'
    : '/portfolio-fenix/',

  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,

    allowedHosts: [
      '.v0.build',
      '.vercel.run',
    ],
  },
}));
