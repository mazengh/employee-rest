import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({
  base: "./",
  plugins: [vue({ template: { compilerOptions: { compatConfig: { MODE: 2 } } } })],
  resolve: { alias: [ { find: /^vue$/, replacement: "@vue/compat" }, { find: "@", replacement: fileURLToPath(new URL("./src", import.meta.url)) } ], extensions: [".mjs",".js",".mts",".ts",".jsx",".tsx",".json",".vue"] },
  build: { outDir: "../backend/public", emptyOutDir: true },
});
