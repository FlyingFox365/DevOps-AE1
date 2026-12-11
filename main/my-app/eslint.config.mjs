import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated files
    "coverage/**",
    "cypress/screenshots/**",
  ]),
  {
    rules: {
      // Cosmetic: quotes typed directly in JSX text. Not a bug.
      "react/no-unescaped-entities": "off",
      // Known technical debt: pages copy the session into state inside useEffect.
      // Kept as a warning so it stays visible. See docs/testing/TESTING.md.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
