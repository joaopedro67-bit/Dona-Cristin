import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import astro from "eslint-plugin-astro";
import typescript from "typescript-eslint";

export default defineConfig([
  eslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.astro"],
    extends: [typescript.configs.recommended],
  },
  ...astro.configs.recommended,
]);
