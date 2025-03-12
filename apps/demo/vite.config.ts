import { defineConfig } from "vite";

export default defineConfig({
  root: "./",
  optimizeDeps: {
    exclude: ['rtv'], 
  },
  server: {
    port: 8000,
  },
  resolve: {
    preserveSymlinks: true
  }
});