/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light : {
          "primary": "#915F6D",      
          "secondary": "#B8A9E0",  
          "accent": "#B8A9E0",
          "neutral": "#5e2e53",    
          "base-100": "#DCD0FF",     
          "base-200": "#cfc1f5", 
          "base-300": "#bfaeec",
          "base-content": "#2a1f2d",
        },
        
      },
      {
        dark: {
          "primary": "#C48A9A",
          "secondary": "#7B68B5",
          "accent": "#7B68B5",
          "neutral": "#2a1f2d",
          "base-100": "#2a1f3d",
          "base-200": "#221833",
          "base-300": "#1a1228",
          "base-content": "#E8DFFF",
        },
      },
      "cupcake", "bumblebee", "emerald", "corporate", "valentine",
    "aqua", "forest", "pastel", "dracula", "coffee","business","abyss","sunset"
    ],
  },
};

