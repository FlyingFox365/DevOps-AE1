import nextJest from 'next/jest.js';

// next/jest wires up the SWC compiler, so the app's ESM/JSX code runs in tests unchanged.
const createJestConfig = nextJest({ dir: './' });

export default createJestConfig({
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/__tests__/**/*.test.js'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' }, // same "@/" alias as jsconfig.json
  collectCoverageFrom: [
    'app/api/**/*.js',
    'app/components/**/*.{js,jsx}',
    'app/**/page.js',
    'lib/**/*.js',
    '!app/api/auth/**',
  ],
  coverageReporters: ['text', 'text-summary', 'lcov'],
  // Fails `npm run test:coverage` if coverage drops below these numbers.
  // Raise them as you add tests; lower only with a reason you can write in your report.
  coverageThreshold: { global: { statements: 15, branches: 15, functions: 12, lines: 15 } },
});
