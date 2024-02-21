import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      src: "/src",
      features: "/src/features",
      styles: "/src/styles",
      assets: "/src/assets",
      utils: "/src/utils",
    },
  },
});
