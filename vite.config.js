import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: 'public',
  plugins: [{
    name: 'space-impact-native-admob-entry',
    apply: 'build',
    transformIndexHtml(html) {
      return {
        html,
        tags: [{
          tag: 'script',
          attrs: { type: 'module', src: './src/admob.js' },
          injectTo: 'body'
        }]
      };
    }
  }],
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
