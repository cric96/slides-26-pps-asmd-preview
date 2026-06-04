import { defineConfig } from 'unocss'

// Brand colors available as utility classes (text-brand-*, bg-brand-*).
// Card / chip / kicker visuals live in style.css.
export default defineConfig({
  theme: {
    colors: {
      brand: {
        primary: '#005587',
        sky: '#0a91c7',
        cyan: '#0e9bb8',
        violet: '#7c3aed',
        emerald: '#0f9d6b',
        amber: '#d97a0a',
        ink: '#1f3346',
      },
    },
  },
})
