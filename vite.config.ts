import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    build: {
      // Prevent Vite from copying the 117 MB public/uploads folder into dist/uploads
      // even temporarily during builds (server.ts serves /uploads directly from public/uploads).
      copyPublicDir: false,
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const srcAssets = path.resolve(ROOT_DIR, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Copy lightweight root public files (manifests, logo, favicon, pdf.worker) into dist/.
      // Only copy public/uploads into dist/uploads on Netlify static builds (NETLIFY=true);
      // Express server.ts serves /uploads/* directly from public/uploads in production.
      {
        name: 'copy-public-without-uploads',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const publicDir = path.resolve(ROOT_DIR, 'public');
          const distDir = path.resolve(ROOT_DIR, 'dist');
          if (!fs.existsSync(publicDir) || !fs.existsSync(distDir)) {
            return;
          }
          const includeUploads = process.env.NETLIFY === 'true';
          for (const entry of fs.readdirSync(publicDir, {withFileTypes: true})) {
            if (entry.name === 'uploads' && !includeUploads) {
              continue;
            }
            const srcPath = path.join(publicDir, entry.name);
            const destPath = path.join(distDir, entry.name);
            fs.cpSync(srcPath, destPath, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': ROOT_DIR,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
