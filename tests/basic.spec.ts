import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.only("Basic", async ({ page }) => {
    await page.goto("https://commitquality.com/practice-api");
})