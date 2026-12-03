import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ??
    'walimatul-khitan-muhammad-alawi-syamsul-arifin';
  const base = process.env.GITHUB_ACTIONS === 'true' ? `/${repositoryName}/` : '/';

  return {
    base,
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
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Root-relative public asset URLs need the project path on GitHub Pages.
          if (process.env.GITHUB_ACTIONS === 'true' && fs.existsSync(distDir)) {
            const rewriteAssetUrls = (directory: string): void => {
              for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
                const filePath = path.join(directory, entry.name);
                if (entry.isDirectory()) {
                  rewriteAssetUrls(filePath);
                } else if (/\.(?:html|js|css|json)$/.test(entry.name)) {
                  const contents = fs.readFileSync(filePath, 'utf-8');
                  const rewritten = contents
                    .replaceAll('/src/assets/', `${base}src/assets/`)
                    .replaceAll('/assets/', `${base}assets/`);
                  if (rewritten !== contents) {
                    fs.writeFileSync(filePath, rewritten, 'utf-8');
                  }
                }
              }
            };
            rewriteAssetUrls(distDir);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
