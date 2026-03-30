import type { Locator, Page } from '@playwright/test';

interface DtLocatorOptions {
  has?: Locator;
  hasNot?: Locator;
  hasText?: string | RegExp;
  hasNotText?: string | RegExp;
}

declare module '@playwright/test' {
  interface Page {
    dtLocator(testId: string, options?: DtLocatorOptions): Locator;
  }

  interface Locator {
    dtLocator(testId: string, options?: DtLocatorOptions): Locator;
  }
}

export function installDtLocator(page: Page): void {
  function dtLocatorFn(
    this: Page | Locator,
    testId: string,
    options?: DtLocatorOptions,
  ): Locator {
    return this.locator(`[data-test="${testId}"]`, options);
  }

  (page as any).dtLocator = dtLocatorFn;

  const locatorProto = Object.getPrototypeOf(page.locator('html'));
  if (!locatorProto.dtLocator) {
    locatorProto.dtLocator = dtLocatorFn;
  }
}
