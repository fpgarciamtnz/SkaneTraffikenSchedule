export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxthub/core'
  ],

  css: ['~/assets/css/main.css'],

  hub: {
    db: 'sqlite',
    kv: true
  },

  runtimeConfig: {
    adminEmail: '',
    resendApiKey: ''
  },

  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
      wrangler: { name: 'theticketapp' }
    }
  },

  compatibilityDate: '2025-01-01',
  future: {
    compatibilityVersion: 4
  },

  devtools: { enabled: true }
})
