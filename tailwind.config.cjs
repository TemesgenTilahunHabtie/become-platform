/** @type {import('tailwindcss').Config} */
module.exports = {
  // PURPOSE: Tell the engine exactly which paths contain layout code files to scan
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",       
    "./components/**/*.{js,ts,jsx,tsx,mdx}", 
    "./services/**/*.{js,ts,jsx,tsx,mdx}",   
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};