import nextPlugin from "eslint-config-next";

export default [
  {
    ignores: [".next"],
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    ...nextPlugin,
  },
];
