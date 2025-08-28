/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // all directories and extensions will correspond to your Nuxt config
    "{srcDir}/components/**/*.{vue,js,jsx,mjs,ts,tsx}",
    "{srcDir}/layouts/**/*.{vue,js,jsx,mjs,ts,tsx}",
    "{srcDir}/pages/**/*.{vue,js,jsx,mjs,ts,tsx}",
    "{srcDir}/plugins/**/*.{js,ts,mjs}",
    "{srcDir}/composables/**/*.{js,ts,mjs}",
    "{srcDir}/utils/**/*.{js,ts,mjs}",
    "{srcDir}/{A,a}pp.{vue,js,jsx,mjs,ts,tsx}",
    "{srcDir}/{E,e}rror.{vue,js,jsx,mjs,ts,tsx}",
    "{srcDir}/app.config.{js,ts,mjs}"
  ],
  theme: {
    container: {
      center: true, // Center the container
      padding: {
        DEFAULT: '5%', // Default paddin
        lg: '3%', 
        xl: '3%', 
        '2xl': '5%', 
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },

    extend: {
      fontFamily: {
        sans: ['"Somar Rounded"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: "#EFF3F2",
          100: "#CDDBD8",
          200: "#B4CAC5",
          300: "#92B1AB",
          400: "#7DA29A",
          500: "#5D8B81",
          600: "#557E75",
          700: "#42635C",
          800: "#334C47",
          900: "#273A36",
        },
        bg: {
          primary: "#FAFAFA",
          link: "#5D8B81"
        },
        text: {
          primary: "#1E1F24",
          terms: "#262626",
          secondary: "#747681",
          link: "#5D8B81",
          blue: "#0F2239",
        }
      },
    },
  },
  plugins: [],
}

