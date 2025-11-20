import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import fs from 'fs';

// Plugin to copy extension files to dist
const copyExtensionFiles = () => {
  return {
    name: 'copy-extension-files',
    closeBundle: () => {
      const files = ['manifest.json', 'background.js'];
      files.forEach(file => {
        fs.copyFileSync(file, `dist/${file}`);
      });
      // Copy content script specifically
      if (!fs.existsSync('dist/assets')) fs.mkdirSync('dist/assets');
      // We copy content_script to root of dist for simplicity in manifest reference
      fs.copyFileSync('public/content_script.js', 'dist/content_script.js');
    }
  };
};

export default defineConfig({
  plugins: [react(), copyExtensionFiles()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        // Fix: Use resolve('index.html') instead of __dirname to avoid TS errors in ESM environment
        main: resolve('index.html'),
      },
    },
  },
});