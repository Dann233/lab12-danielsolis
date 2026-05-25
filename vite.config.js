import { defineConfig } from "vite";

export default defineConfig({
  base: "/lab11-danielsolis/",
  publicDir: "public",
  build: {
    outDir: "dist",
  },
  test: {
    environment: "happy-dom",
    globals: true,
  },
});