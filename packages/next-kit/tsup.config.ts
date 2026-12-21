import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "chat/index": "src/chat/index.ts",
    "voice/index": "src/voice/index.ts",
    "dev/index": "src/dev/index.ts",
    "agent/index": "src/agent/index.ts",
    "overlay/index": "src/overlay/index.ts",
    "motion/index": "src/motion/index.ts",
    "typography/index": "src/typography/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  splitting: true,
  treeshake: true,
});
