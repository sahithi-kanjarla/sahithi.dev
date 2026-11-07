export default {
  content: ["./games/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      fontFamily: {
        hand: ['"Patrick Hand"', '"Segoe Print"', "cursive"],
        pixel: ["VT323", "ui-monospace", "monospace"],
        silk: ["Silkscreen", "VT323", "monospace"]
      }
    }
  }
};
