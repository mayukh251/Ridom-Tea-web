import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Windows can temporarily lock copied public images in dist/seq, which makes
    // Vite's pre-build cleanup fail with EPERM during unlink. Keeping dist in
    // place avoids that fragile delete step while still writing the fresh build.
    emptyOutDir: false,
  },
});
