import { defineConfig, loadEnv } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  // Load VITE_-prefixed variables for the active mode.
  const env = loadEnv(mode, process.cwd(), "VITE_");

  return {
    // The default Vite base path works for root-domain deployments.
    // Set VITE_BASE_PATH in an environment file for a subpath deployment.
    base: env.VITE_BASE_PATH || "/",
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url))
      }
    },
    build: {
      outDir: "dist",
      sourcemap: mode !== "production",
      minify: "esbuild",
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
      rollupOptions: {
        output: {
          entryFileNames: "assets/[name]-[hash].js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]"
        }
      }
    },
    server: {
      host: "localhost",
      port: 5173,
      strictPort: true
    },
    preview: {
      host: "localhost",
      port: 4173,
      strictPort: true
    }
  };
});