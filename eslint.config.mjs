import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  // Prettier와 충돌하는 ESLint 규칙 비활성화
  ...compat.extends("prettier"),
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx,jsx}"],
    rules: {
      // .lintstagedrc.mjs 등 설정 파일에서 익명 default export 허용
      "import/no-anonymous-default-export": "off",
    },
  },
  {
    files: ["tailwind.config.ts", "postcss.config.js"],
    rules: {
      // Tailwind 설정 파일에서 require() 허용
      "@typescript-eslint/no-require-imports": "off",
    },
  },
];

export default eslintConfig;
