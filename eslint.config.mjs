import nextConfig from "eslint-config-next";

/**
 * Flat ESLint config for liluts-site.
 *
 * `eslint-config-next` v16 ships a native flat-config array (it no
 * longer needs the `@eslint/eslintrc` FlatCompat shim), so we spread
 * it directly and append our own ignores. Run with `npm run lint`
 * (which calls `eslint .`).
 */
const eslintConfig = [
  ...nextConfig,
  {
    ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
