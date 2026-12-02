import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.only("Basic", async ({ page }) => {
    await page.goto("https://commitquality.com/practice-api");
    await page.locator(".back-link").waitFor();

    // check whole page
    const axeBuilder = await new AxeBuilder({ page }).analyze();
    expect(axeBuilder.violations).toEqual([]);
});