import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:4000/api/v1', // override with NUXT_PUBLIC_API_BASE
      devTools: process.env.NODE_ENV !== 'production', // dev-only: /design-system page + "view as role" switcher
    },
  },
});
