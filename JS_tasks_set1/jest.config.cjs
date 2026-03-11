module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest"
  },
  testMatch: ["**/?(*.)+(spec|test).[jt]s?(x)"],
  // testMatch: ["**/task1.test.ts"],
};
