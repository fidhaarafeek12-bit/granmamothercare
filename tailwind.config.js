/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        logo: {
          cream: '#FAF6EC',       // Warm luminous cream from logo
          ivory: '#F5EFE0',       // Soft ivory backdrop
          card: '#FFFDF9',        // Pristine card background
          green: '#263E1F',       // Deep forest green from GRANMA title
          darkForest: '#1A2C15',  // Deeper background forest
          sage: '#5D754B',        // Sage green from logo border ring
          lightSage: '#829970',   // Gentle herbal accent
          tint: '#EEF3E9',        // Very soft sage wash
          gold: '#C5A45B',        // Muted antique gold
          amber: '#D4AF37',       // Radiant warm gold
          text: '#283223',        // Soft earthy deep text
          muted: '#5B6754',       // Muted sage-slate text
        },
        ayur: {
          green: '#263E1F',
          darkGreen: '#1A2C15',
          forest: '#182813',
          olive: '#5D754B',
          lightOlive: '#829970',
          sage: '#9EB18F',
          cream: '#FAF6EC',
          ivory: '#F5EFE0',
          sand: '#EAE1CE',
          gold: '#C5A45B',
          amber: '#D4AF37',
          text: '#283223',
          textMuted: '#5B6754',
          cardBg: '#FFFDF9',
        }
      },
      fontFamily: {
        brand: ['"Cinzel"', '"Marcellus"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cinzel"', 'Georgia', 'serif'],
        heading: ['"Playfair Display"', '"Marcellus"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        bodySerif: ['"Lora"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Alex Brush"', 'cursive'],
      },
      boxShadow: {
        'soft-glow': '0 10px 30px -5px rgba(38, 62, 31, 0.08), 0 4px 15px -3px rgba(197, 164, 91, 0.08)',
        'luxury': '0 20px 45px -10px rgba(38, 62, 31, 0.12), 0 8px 20px -5px rgba(197, 164, 91, 0.12)',
        'medallion': '0 15px 35px -5px rgba(93, 117, 75, 0.25), 0 0 0 1px rgba(93, 117, 75, 0.3)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      screens: {
        'xs': '375px',
      }
    },
  },
  plugins: [],
}
