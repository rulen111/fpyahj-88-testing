module.exports = {
  testEnvironment: "node",
  testMatch: ["<rootDir>/e2e/**/*.test.js"],
  testTimeout: 30000,
  setupFilesAfterEnv: ["<rootDir>/e2e/setupTests.js"],
};
