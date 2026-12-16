import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // "static" avoids clashing with public/Assets on case-insensitive disks.
  build: { outDir: "build", assetsDir: "static" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
