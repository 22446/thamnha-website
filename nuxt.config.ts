import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      api_base_url: 'https://dashboard.thamnha.net/api/'
      // api_base_url: 'https://backend.ctva.org.sa/api'
    }
  },
  // Ensure proper SSR/CSR handling for device ID
  ssr: true,
  nitro: {
    experimental: {
      wasm: true
    }
  },
  modules: [
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@primevue/nuxt-module',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate',
    '@nuxtjs/tailwindcss',
    'nuxt-aos'
  ],
  i18n: {
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        file: 'en.json',
        name: 'English',
        dir: 'ltr',
      },
      {
        code: 'ar',
        iso: 'ar-SA',
        file: 'ar.json',
        name: 'العربية',
        dir: 'rtl',
      },
    ],
    lazy: true,
    strategy: 'prefix_except_default',
    defaultLocale: 'ar',
    detectBrowserLanguage: false,
    vueI18n: './i18n.config.ts',
  },
  pinia: {
  },
  primevue: {
    importTheme: { from: "@/themes/theme.js" },
    options: {
      // unstyled: true,
      zIndex: {
        modal: 3000
      },
      ripple: true,
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '' // for disable dark mode
        }
      }
    }
  },
  tailwindcss: {
    config: {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Somar Rounded"', 'sans-serif'],
            // mono: ['"Fira Code"', 'monospace'],  
          },
        },
      },
    }
  },
  css: ['~/assets/styles/partials/_global.scss', '~/assets/css/transitions.css' ,   'primeicons/primeicons.css'],
  app: {
    pageTransition: {
      name: 'page',
      mode: 'out-in'
    },
    head: {
      title: 'Thamnha-ثمنها',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    },
    layoutTransition: {
      name: 'layout',
      mode: 'out-in'
    }
  }
})