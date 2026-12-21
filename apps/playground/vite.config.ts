import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/next-kit/" : "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@nextera/next-kit/styles.css": resolve(__dirname, "../../packages/next-kit/src/styles/index.css"),
      "@nextera/next-kit/chat": resolve(__dirname, "../../packages/next-kit/src/chat/index.ts"),
      "@nextera/next-kit/voice": resolve(__dirname, "../../packages/next-kit/src/voice/index.ts"),
      "@nextera/next-kit/dev": resolve(__dirname, "../../packages/next-kit/src/dev/index.ts"),
      "@nextera/next-kit/agent": resolve(__dirname, "../../packages/next-kit/src/agent/index.ts"),
      "@nextera/next-kit/overlay": resolve(__dirname, "../../packages/next-kit/src/overlay/index.ts"),
      "@nextera/next-kit/motion": resolve(__dirname, "../../packages/next-kit/src/motion/index.ts"),
      "@nextera/next-kit/typography": resolve(__dirname, "../../packages/next-kit/src/typography/index.ts"),
      "@nextera/next-kit": resolve(__dirname, "../../packages/next-kit/src/index.ts"),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
