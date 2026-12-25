import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: {
      '@opencv-weblab/ui': fileURLToPath(new URL('./packages/ui/src/index.tsx', import.meta.url)),
      react: fileURLToPath(new URL('./apps/web/node_modules/react', import.meta.url)),
      'react-dom': fileURLToPath(new URL('./apps/web/node_modules/react-dom', import.meta.url)),
    },
  },
  test: { include: ['tests/**/*.test.{ts,tsx}'], testTimeout: 30000 },
});
