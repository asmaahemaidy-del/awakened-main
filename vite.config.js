import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // Raise chunk-size warning threshold to avoid false noise
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Split heavy third-party libs into separate cacheable chunks
        manualChunks(id) {
          if (id.includes("node_modules/framer-motion")) return "framer-motion";
          if (
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react/") ||
            id.includes("node_modules/scheduler")
          )
            return "react-core";
          if (
            id.includes("node_modules/react-router") ||
            id.includes("node_modules/@remix-run")
          )
            return "react-router";
          if (id.includes("node_modules/lucide-react")) return "lucide";
        },
      },
    },
  },
});
