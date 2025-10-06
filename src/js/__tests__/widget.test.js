import { CreditCardValidatorWidget } from "../widget";

describe("CreditCardValidatorWidget", () => {
  let container;
  let widget;

  beforeEach(() => {
    document.body.innerHTML = '<div class="container"></div>';
    container = document.querySelector(".container");
    widget = new CreditCardValidatorWidget(container);
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  test("should render widget markup", () => {
    widget.bindToDOM();
    expect(container.innerHTML).toEqual(CreditCardValidatorWidget.markup);
  });

  test("should have correct selectors", () => {
    expect(CreditCardValidatorWidget.selector).toBe(
      ".credit-card-validator-widget",
    );
    expect(CreditCardValidatorWidget.inputSelector).toBe(".card-input");
    expect(CreditCardValidatorWidget.validateButtonSelector).toBe(
      ".validate-button",
    );
    expect(CreditCardValidatorWidget.cardIconSelector).toBe(".card-icon");
    expect(CreditCardValidatorWidget.resultSelector).toBe(".validation-result");
  });

  test("should bind DOM elements correctly", () => {
    widget.bindToDOM();

    expect(widget.element).toBeTruthy();
    expect(widget.input).toBeTruthy();
    expect(widget.validateButton).toBeTruthy();
    expect(widget.cardIcons).toBeTruthy();
    expect(widget.resultElement).toBeTruthy();
  });

  test("should validate valid Visa card and highlight icon", () => {
    widget.bindToDOM();

    widget.input.value = "4111111111111111";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Valid visa card");
    expect(widget.resultElement.classList.contains("success")).toBe(true);

    const visaIcon = widget.element.querySelector('[data-card-type="visa"]');
    expect(visaIcon.classList.contains("active")).toBe(true);
  });

  test("should validate valid MasterCard and highlight icon", () => {
    widget.bindToDOM();

    widget.input.value = "5555555555554444";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Valid mastercard card");
    expect(widget.resultElement.classList.contains("success")).toBe(true);

    const mastercardIcon = widget.element.querySelector(
      '[data-card-type="mastercard"]',
    );
    expect(mastercardIcon.classList.contains("active")).toBe(true);
  });

  test("should validate valid American Express and highlight icon", () => {
    widget.bindToDOM();

    widget.input.value = "378282246310005";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Valid amex card");
    expect(widget.resultElement.classList.contains("success")).toBe(true);

    const amexIcon = widget.element.querySelector('[data-card-type="amex"]');
    expect(amexIcon.classList.contains("active")).toBe(true);
  });

  test("should validate valid Mir card and highlight icon", () => {
    widget.bindToDOM();

    widget.input.value = "2200000000000004";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Valid mir card");
    expect(widget.resultElement.classList.contains("success")).toBe(true);

    const mirIcon = widget.element.querySelector('[data-card-type="mir"]');
    expect(mirIcon.classList.contains("active")).toBe(true);
  });

  test("should show error for invalid card number", () => {
    widget.bindToDOM();

    widget.input.value = "1234567890123456";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Invalid card number");
    expect(widget.resultElement.classList.contains("error")).toBe(true);

    // All icons should be inactive
    widget.cardIcons.forEach((icon) => {
      expect(icon.classList.contains("active")).toBe(false);
    });
  });

  test("should show error for empty input", () => {
    widget.bindToDOM();

    widget.input.value = "";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Please enter a card number");
    expect(widget.resultElement.classList.contains("error")).toBe(true);
  });

  test("should reset card icons when validating invalid card", () => {
    widget.bindToDOM();

    // First validate a valid card
    widget.input.value = "4111111111111111";
    widget.validateButton.click();

    const visaIcon = widget.element.querySelector('[data-card-type="visa"]');
    expect(visaIcon.classList.contains("active")).toBe(true);

    // Then validate an invalid card
    widget.input.value = "1234567890123456";
    widget.validateButton.click();

    widget.cardIcons.forEach((icon) => {
      expect(icon.classList.contains("active")).toBe(false);
    });
  });

  test("should handle card numbers with spaces", () => {
    widget.bindToDOM();

    widget.input.value = "4111 1111 1111 1111";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Valid visa card");
    expect(widget.resultElement.classList.contains("success")).toBe(true);
  });

  test("should handle card numbers with dashes", () => {
    widget.bindToDOM();

    widget.input.value = "5555-5555-5555-4444";
    widget.validateButton.click();

    expect(widget.resultElement.textContent).toBe("Valid mastercard card");
    expect(widget.resultElement.classList.contains("success")).toBe(true);
  });
});
