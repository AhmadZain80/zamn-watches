/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    light: '#F1D592',
                    DEFAULT: '#D4AF37',
                    dark: '#B8962E',
                },
                luxury: {
                    black: '#0A0A0A',
                    soft: '#141414',
                    gray: '#888888',
                }
            },
            fontFamily: {
                heading: ['var(--font-playfair)', 'serif'],
                sans: ['var(--font-outfit)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
