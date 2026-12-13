import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // Raise chunk-size warning threshold to avoid false noise
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Split core framework libs into cacheable chunks; keep lazy-only libs (like framer-motion) out of the entry preload graph
        manualChunks(id) {
          const norm = id.replace(/\\/g, "/");
          if (
            norm.includes("/node_modules/react-dom/") ||
            norm.includes("/node_modules/react/") ||
            norm.includes("/node_modules/scheduler/")
          )
            return "react-core";
          if (
            norm.includes("/node_modules/react-router/") ||
            norm.includes("/node_modules/@remix-run/")
          )
            return "react-router";
        },
      },
    },
  },
});
