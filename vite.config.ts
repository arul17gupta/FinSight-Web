import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Libraries that change rarely get their own long-cached chunks
const VENDOR_CHUNKS: Record<string, string[]> = {
  react: ['react', 'react-dom', 'react-router', 'scheduler'],
  data: ['@tanstack/react-query', '@reduxjs/toolkit', 'react-redux', 'axios'],
  charts: ['recharts', 'd3-', 'victory-vendor'],
  forms: ['react-hook-form', '@hookform/resolvers', 'zod'],
  ui: ['@radix-ui', 'lucide-react', 'clsx', 'tailwind-merge', 'class-variance-authority'],
}

const NODE_MODULES = 'node_modules/'

const vendorChunk = (id: string) => {
  // Rollup's CommonJS helpers must sit with React, or every page waits for the chart chunk
  if (id.includes('commonjsHelpers')) return 'vendor-react'
  const at = id.lastIndexOf(NODE_MODULES) // Vite ids use forward slashes, even on Windows
  if (at === -1) return undefined
  const pkg = id.slice(at + NODE_MODULES.length)
  for (const [chunk, prefixes] of Object.entries(VENDOR_CHUNKS)) {
    if (prefixes.some((prefix) => pkg.startsWith(prefix))) return `vendor-${chunk}`
  }
  return undefined
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: { manualChunks: vendorChunk },
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
})
