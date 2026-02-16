/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'maekit-violet': '#8B5CF6',
                'maekit-pink': '#F472B6',
                'maekit-yellow': '#FACC15',
                'maekit-dark': '#1E293B',
                'maekit-gray': '#64748B',
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif'],
            },
            animation: {
                'fade-in-up': 'fade-in-up 0.8s cubic-bezier(0.2, 1, 0.3, 1) forwards',
                'breathing': 'breathing 8s ease-in-out infinite',
                'levitate': 'levitate 4s ease-in-out infinite',
            },
            keyframes: {
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'breathing': {
                    '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
                    '50%': { transform: 'scale(1.02)', opacity: '1' },
                },
                'levitate': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                }
            }
        },
    },
    plugins: [],
}
