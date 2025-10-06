import puppeteer from "puppeteer";

describe("Credit Card Validator E2E Tests", () => {
  let browser;
  let page;

  beforeEach(async () => {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 50,
    });

    page = await browser.newPage();
  });

  afterEach(async () => {
    await browser.close();
  });

  test("should render widget on page load", async () => {
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const widget = await page.$(".credit-card-validator-widget");
    expect(widget).toBeTruthy();
  });

  test("should validate valid Visa card", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("4111111111111111");
    await button.click();

    await page.waitForSelector(".validation-result.success");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Valid visa card");

    const visaIcon = await page.$('[data-card-type="visa"]');
    const isActive = await page.evaluate(
      (el) => el.classList.contains("active"),
      visaIcon,
    );
    expect(isActive).toBe(true);
  });

  test("should validate valid MasterCard", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("5555555555554444");
    await button.click();

    await page.waitForSelector(".validation-result.success");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Valid mastercard card");

    const mastercardIcon = await page.$('[data-card-type="mastercard"]');
    const isActive = await page.evaluate(
      (el) => el.classList.contains("active"),
      mastercardIcon,
    );
    expect(isActive).toBe(true);
  });

  test("should validate valid American Express", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("378282246310005");
    await button.click();

    await page.waitForSelector(".validation-result.success");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Valid amex card");

    const amexIcon = await page.$('[data-card-type="amex"]');
    const isActive = await page.evaluate(
      (el) => el.classList.contains("active"),
      amexIcon,
    );
    expect(isActive).toBe(true);
  });

  test("should validate valid Mir card", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("2200000000000004");
    await button.click();

    await page.waitForSelector(".validation-result.success");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Valid mir card");

    const mirIcon = await page.$('[data-card-type="mir"]');
    const isActive = await page.evaluate(
      (el) => el.classList.contains("active"),
      mirIcon,
    );
    expect(isActive).toBe(true);
  });

  test("should show error for invalid card number", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("1234567890123456");
    await button.click();

    await page.waitForSelector(".validation-result.error");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Invalid card number");

    // Check that no card icons are active
    const activeIcons = await page.$$(".card-icon.active");
    expect(activeIcons.length).toBe(0);
  });

  test("should show error for empty input", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const button = await page.$(".validate-button");
    await button.click();

    await page.waitForSelector(".validation-result.error");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Please enter a card number");
  });

  test("should handle card numbers with spaces", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("4111 1111 1111 1111");
    await button.click();

    await page.waitForSelector(".validation-result.success");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Valid visa card");
  });

  test("should handle card numbers with dashes", async () => {
    jest.setTimeout(10000);
    await page.goto("http://localhost:9000");

    await page.waitForSelector(".credit-card-validator-widget");

    const input = await page.$(".card-input");
    const button = await page.$(".validate-button");

    await input.type("5555-5555-5555-4444");
    await button.click();

    await page.waitForSelector(".validation-result.success");

    const result = await page.$eval(
      ".validation-result",
      (el) => el.textContent,
    );
    expect(result).toBe("Valid mastercard card");
  });
});
