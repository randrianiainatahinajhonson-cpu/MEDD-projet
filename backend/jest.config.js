module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'src/utils/**/*.js',
    '!src/utils/validators.js'
  ],
  coverageDirectory: 'coverage'
};
