import { defineVitestConfig } from '@nuxt/test-utils/config';

export default defineVitestConfig({
  test: {
    reporters: [
      'junit', 'basic', 'vitest-sonar-reporter',
    ],
    outputFile: {
      'vitest-sonar-reporter': 'build/test-results/vitest/TESTS-results-sonar.xml',
      'junit': 'build/test-results/tests.xml',
    },
    include: ['**/*.spec.ts'],
    globals: true,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportsDirectory: 'build/test-results',
    },
  },
});
