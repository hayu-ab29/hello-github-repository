const security = require("eslint-plugin-security");

module.exports = [
  {
    ignores: ["node_modules/**", "eslint.config.js"]
  },
  security.configs.recommended,
  {
    rules: {
      "no-eval": "error",
      "security/detect-object-injection": "warn"
    }
  }
];
