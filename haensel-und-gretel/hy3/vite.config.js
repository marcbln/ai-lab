import { defineConfig } from "vite";
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

// The app is written as classic (non-module) scripts referenced relatively
// (./src/...). Vite leaves those tags as external, so we copy the whole src/
// tree into dist/src after the build so the production bundle works the same
// way as the dev server and a plain static file server.
export default defineConfig({
  build: {
    rollupOptions: {
      plugins: [
        {
          name: "copy-src-to-dist",
          closeBundle() {
            const src = resolve(root, "src");
            const dest = resolve(root, "dist/src");
            if (!existsSync(src)) return;
            mkdirSync(dirname(dest), { recursive: true });
            cpSync(src, dest, { recursive: true });
          },
        },
      ],
    },
  },
});
