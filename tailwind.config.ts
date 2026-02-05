import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Kita arahkan ke folder components yang baru dibuat
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#030014",     
          dark: "#0F0728",      
          primary: "#A855F7",   
          secondary: "#EC4899", 
          accent: "#22D3EE",    
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;