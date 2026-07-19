import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// NOTE: Update `base` to match your GitHub repository name before deploying,
// e.g. base: '/re-oil-nexus/'. Keep as '/' for a custom domain or user/org page.
export default defineConfig({
  plugins: [react()],
  base: '/re-oil-nexus/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
