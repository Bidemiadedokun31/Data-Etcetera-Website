const nextJest = require("next/jest");

// nextJest() reads your next.config.mjs + .babelrc automatically, so Jest
// understands TypeScript, JSX, CSS imports, and the "@/..." path alias the
// same way Next.js itself does.
const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  testEnvironment: "jest-environment-jsdom",
};

module.exports = createJestConfig(customJestConfig);
