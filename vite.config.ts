import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  resolve: {
    alias: { '@instinct/files': fileURLToPath(new URL('./src/shim.tsx', import.meta.url)) },
  },
  esbuild: { jsx: 'transform' },
});
