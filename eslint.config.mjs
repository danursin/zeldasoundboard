import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextTs from "eslint-config-next/typescript";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettierRecommended from "eslint-plugin-prettier/recommended";

export default defineConfig([
    globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "*.config.*", ".prettierrc.js"]),
    js.configs.recommended,
    ...nextVitals,
    ...nextTs,
    prettierRecommended,
    {
        rules: {
            "sort-imports": "error"
        }
    }
]);
