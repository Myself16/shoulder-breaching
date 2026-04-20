/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: {
                    primary: '#0f172a',
                    secondary: '#1e293b',
                },
                accent: {
                    primary: '#0ea5e9',
                    secondary: '#38bdf8',
                },
                danger: {
                    low: '#f43f5e',
                    medium: '#e11d48',
                    high: '#be123c',
                }
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
