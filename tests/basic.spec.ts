import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.only("Basic", async ({ page }) => {
    await page.goto("https://commitquality.com/practice-api");
    await page.locator(".back-link").waitFor();

    // check whole page
    const axeBuilder = await new AxeBuilder({ page }).analyze();
    expect(axeBuilder.violations).toEqual([]);

    // only certain elements
    const axeBuilder2 = await new AxeBuilder({ page })
    .include(".back-link")
    .analyze();
    expect(axeBuilder2.violations).toEqual([]);

    // exclude certain elements
    const axeBuilder3 = await new AxeBuilder({ page })
    .exclude("h2")
    .analyze();
    expect(axeBuilder3.violations).toEqual([]);

    // with specific tags
    const axeBuilder4 = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .analyze();
    expect(axeBuilder4.violations).toEqual([]);

    // with specific tags
    const axeBuilder4_1 = await new AxeBuilder({ page })
    .withTags(["best-practice"])
    .analyze();
    expect(axeBuilder4_1.violations).toEqual([]);

    // disable specific rules
    const axeBuilder5 = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .disableRules(["region"])  // kept in array because could have multiple rules to ignore
    .analyze();
    expect(axeBuilder5.violations).toEqual([]);


    });