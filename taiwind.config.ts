import type { Config } from 'tailwindcss';
const svgToDataUrl = require ("mini-svg-data-url")
const color = require ("tailwindcss/colors")
const {
    default:flattenColorPalette,
} = require ("tailwindcss/lib/util/flattenColorPalette")
const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#0ea5e9', // example custom color
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui'],
            },
        },
    },
    plugins: [
        
    ],
};

export default config;