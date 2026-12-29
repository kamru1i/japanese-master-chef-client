import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("firebase")) return "firebase";
          if (
            id.includes("/react/") ||
            id.includes("/react-dom/") ||
            id.includes("react-router")
          ) {
            return "react-vendor";
          }
          if (id.includes("jspdf") || id.includes("fflate") || id.includes("fast-png")) {
            return "pdf-vendor";
          }
          if (
            id.includes("react-icons") ||
            id.includes("react-hot-toast") ||
            id.includes("react-hook-form") ||
            id.includes("swiper") ||
            id.includes("lottie")
          ) {
            return "ui-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
