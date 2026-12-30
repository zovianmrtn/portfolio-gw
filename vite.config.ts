import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [{
    name: 'normalize-98-css-hover',
    enforce: 'pre',
    transform(css, id) {
      if (id.endsWith('/98.css')) {
        return css.replaceAll('(not(hover))', '(hover: none)')
      }
    },
  }],
})
