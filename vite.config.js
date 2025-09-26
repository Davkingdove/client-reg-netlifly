import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://regdeploy-4a5e654db5c7.herokuapp.com',
        changeOrigin: true,
        secure: false,
      }
    },
    fs: {
      strict: false
    },
    historyApiFallback: true
  }
});
