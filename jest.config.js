module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/js/setupTests.js"],
  testMatch: [
    "<rootDir>/src/**/__tests__/**/*.js",
    "<rootDir>/src/**/*.test.js",
  ],
  collectCoverageFrom: [
    "src/js/**/*.js",
    "!src/js/**/*.test.js",
    "!src/js/setupTests.js",
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
};
