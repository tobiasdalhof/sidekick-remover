import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'inter-license',
      apply: 'build',
      async buildStart() {
        this.emitFile({
          type: 'asset',
          fileName: 'licenses/inter.txt',
          source: await readFile(
            resolve(import.meta.dirname, 'node_modules/@fontsource-variable/inter/LICENSE'),
          ),
        })
      },
    },
  ],
  root: 'src',
  base: './',
  publicDir: '../extension',
  build: {
    outDir: '../dist',
    emptyOutDir: false,
    target: 'es2022',
    modulePreload: false,
    rolldownOptions: {
      input: {
        popup: resolve(import.meta.dirname, 'src/popup.html'),
        content: resolve(import.meta.dirname, 'src/content.ts'),
      },
      output: {
        entryFileNames: '[name].js',
      },
    },
  },
})
