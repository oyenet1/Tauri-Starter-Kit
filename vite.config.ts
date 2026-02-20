/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import ui from "@nuxt/ui/vite";
import VueRouter from "unplugin-vue-router/vite";
import { VueRouterAutoImports } from "unplugin-vue-router";
import { fileURLToPath, URL } from "node:url";

// @ts-expect-error process is a nodejs global
const host = process.env.TAURI_DEV_HOST;

// https://vite.dev/config/
export default defineConfig(async () => ({
  plugins: [
    // File-based routing — MUST be before vue()
    VueRouter({
      routesFolder: "src/pages",
      dts: "typed-router.d.ts",
    }),

    vue(),

    ui({
      colorMode: true,
      // Nuxt UI bundles unplugin-auto-import internally.
      // Use this option to add extra auto-import presets.
      autoImport: {
        imports: ["vue", "pinia", VueRouterAutoImports, "@vueuse/core"],
        vueTemplate: true,
      },
    }),
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },

  // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
  //
  // 1. prevent Vite from obscuring rust errors
  clearScreen: false,
  // 2. tauri expects a fixed port, fail if that port is not available
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      // 3. tell Vite to ignore watching `src-tauri`
      ignored: ["**/src-tauri/**"],
    },
  },
}));
