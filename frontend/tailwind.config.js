import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                gold: {
                    50:  '#fdfbf0',
                    100: '#faf3d0',
                    200: '#f5e49e',
                    300: '#edcf60',
                    400: '#e4ba30',
                    500: '#d4a017',
                    600: '#b8860b',
                    700: '#946c08',
                    800: '#7a5a0a',
                    900: '#634a0d',
                },
            },
        },
    },

    plugins: [forms],
};
