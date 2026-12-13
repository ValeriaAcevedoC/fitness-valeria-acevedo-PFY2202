module.exports = {
  testEnvironment: 'jest-fixed-jsdom',

  testEnvironmentOptions: {
    url: 'http://localhost/',
    customExportConditions: ['node', 'node-addons'],
  },

  extensionsToTreatAsEsm: ['.jsx'],

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },

  setupFilesAfterEnv: [
    '<rootDir>/src/tests/setupTests.js',
  ],

  testMatch: [
    '<rootDir>/src/tests/**/*.test.js',
    '<rootDir>/src/tests/**/*.test.jsx',
  ],

  moduleNameMapper: {
    '\\.css$': '<rootDir>/src/tests/styleMock.js',
  },

  clearMocks: true,

  restoreMocks: true,

  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/tests/**',
    '!src/mocks/**',
    '!src/main.jsx',
  ],

  coverageDirectory: 'coverage',

  coverageProvider: 'v8',

  coverageReporters: [
    'text',
    'html',
    'lcov',
  ],

  coverageThreshold: {
    global: {
      statements: 95,
      branches: 90,
      functions: 95,
      lines: 95,
    },
  },
};