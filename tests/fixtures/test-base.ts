import { test as baseTest, expect } from '@playwright/test';

export interface ExtendedTestFixtures {
  /** Array of captured console error messages during test execution */
  consoleErrors: string[];
  /** Array of captured uncaught page error objects */
  pageErrors: Error[];
  /** Array of failed network request URLs (HTTP 4xx/5xx) */
  failedRequests: string[];
}

export const test = baseTest.extend<ExtendedTestFixtures>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await use(errors);
  },

  pageErrors: async ({ page }, use) => {
    const errors: Error[] = [];
    page.on('pageerror', (error) => {
      errors.push(error);
    });
    await use(errors);
  },

  failedRequests: async ({ page }, use) => {
    const failed: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400) {
        failed.push(`${response.status()} ${response.url()}`);
      }
    });
    await use(failed);
  },
});

export { expect };
