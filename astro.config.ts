import { defineConfig } from 'astro/config'

import svelte from '@astrojs/svelte'
import Icons from 'unplugin-icons/vite'

export default defineConfig({
  trailingSlash: 'always',
  publicDir: 'public',
  site: 'https://wyziesubtitles.com',
  prefetch: {
    prefetchAll: true
  },
  vite: {
    plugins: [
      Icons({
        compiler: 'svelte',
        autoInstall: true
      })
    ],
    optimizeDeps: {
      exclude: ['fsevents']
    }
  },
  integrations: [svelte()],
  output: 'static'
})
