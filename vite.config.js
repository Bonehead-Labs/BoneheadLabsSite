import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { POSTS_DIR, readPosts } from './scripts/blog-schedule.mjs'

// Serves the blog posts as `virtual:blog-posts`. A build includes only the posts dated today or
// earlier in Melbourne (see scripts/blog-schedule.mjs); the dev server includes every post.
function blogPosts(includeScheduled) {
  const id = 'virtual:blog-posts'
  const resolved = '\0' + id
  return {
    name: 'bonehead-blog-posts',
    resolveId(source) {
      if (source === id) return resolved
    },
    load(source) {
      if (source !== resolved) return
      const posts = readPosts({ includeScheduled })
      for (const post of posts) this.addWatchFile(path.join(POSTS_DIR, post.file))
      const entries = posts.map((post) => [`/src/blog/posts/${post.file}`, post.raw])
      return `export default ${JSON.stringify(Object.fromEntries(entries))};`
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const isDev = command === 'serve';
  const base = '/'; // Now using custom domain, so base path is root
  return {
    plugins: [react(), blogPosts(isDev)],
    base,
    server: {
      port: 3000,
      open: true,
      watch: {
        usePolling: true,
        interval: 1000
      }
    },
    publicDir: 'public',
    define: {
      __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
      'import.meta.env.VITE_BASE_URL': JSON.stringify(base)
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: undefined,
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: 'css/[name]-[hash].[ext]'
        }
      }
    }
  }
})
