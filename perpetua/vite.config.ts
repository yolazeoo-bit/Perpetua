import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const STATIC_ROOT_FILES = [
  'styles.css',
  'map-data.js',
  'game.js',
  'multiplayer.js',
  'login-bg.svg',
  'schema.sql',
];

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'copy-static-html-css-js',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) return;
        for (const file of STATIC_ROOT_FILES) {
          const src = path.resolve(__dirname, file);
          const dst = path.resolve(distDir, file);
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, dst);
          }
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
