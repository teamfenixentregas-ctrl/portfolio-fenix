import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  base: process.env.VERCEL
    ? '/'
    : '/portfolio-fenix/',

  server: {
    allowedHosts: [
      'sb-yxlts16ji7uj.vercel.run'
    ]
  }
});
