import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy: any request starting with "/api" is forwarded to the Express backend on port 4000.
    // This is why baseUrl in apiSlice.js can be "" (empty).
    proxy: {
      "/api": { target: "http://localhost:4000", changeOrigin: true },
    },
  },
});