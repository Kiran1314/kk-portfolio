/** Colors map to CSS variables so dark/light switch needs no per-class variants. */
module.exports = {
  content: ["./app/**/*.js", "./components/**/*.js"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", fg: "var(--fg)", muted: "var(--muted)", card: "var(--card)",
        line: "var(--line)", brand: "#F97316", cyan: "#22D3EE",
      },
    },
  },
  plugins: [],
};
