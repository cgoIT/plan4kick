import { defineVitestConfig } from '@nuxt/test-utils/config';

export default defineVitestConfig({
  test: {
    reporters: [
      'default',
      'vitest-sonar-reporter',
    ],
    include: ['**/*.spec.ts'],
    environment: 'jsdom',
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportsDirectory: 'build/test-results',
    },
    outputFile: {
      'vitest-sonar-reporter': 'build/test-results/vitest/TESTS-results-sonar.xml',
    },
  },
});
