// Tailwind play-CDN config (must load right after the Tailwind CDN script)
tailwind.config = {
  theme: {
    extend: {
      colors: { primary: '#7AD9B0', secondary: '#8A5C9E', deep: '#123C32', cream: '#F4EBDD', paper: '#FCFBF7' },
      fontFamily: { serif: ['"Playfair Display"', 'serif'], sans: ['"Plus Jakarta Sans"', 'sans-serif'] }
    }
  }
};
