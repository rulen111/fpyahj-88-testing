import { validateCreditCard } from "./validators";

export class CreditCardValidatorWidget {
  constructor(parentEl) {
    this.parentEl = parentEl;
    this.onValidate = this.onValidate.bind(this);
  }

  static get markup() {
    return `
      <div class="credit-card-validator-widget">
        <div class="card-input-container">
          <input type="text" id="card-number-input" class="card-input" placeholder="Enter card number">
          <button type="button" class="validate-button">Click to Validate</button>
        </div>
        <div class="card-icons">
          <div class="card-icon visa" data-card-type="visa">
            <img src="img/visa.png" alt="Visa" class="card-image">
          </div>
          <div class="card-icon mastercard" data-card-type="mastercard">
            <img src="img/mastercard.png" alt="MasterCard" class="card-image">
          </div>
          <div class="card-icon amex" data-card-type="amex">
            <img src="img/amex.png" alt="American Express" class="card-image">
          </div>
          <div class="card-icon mir" data-card-type="mir">
            <img src="img/mir.png" alt="Mir" class="card-image">
          </div>
          <div class="card-icon discover" data-card-type="discover">
            <img src="img/discover.png" alt="Discover" class="card-image">
          </div>
          <div class="card-icon jcb" data-card-type="jcb">
            <img src="img/jcb.png" alt="JCB" class="card-image">
          </div>
        </div>
        <div class="validation-result"></div>
      </div>
    `;
  }

  static get validateButtonSelector() {
    return ".validate-button";
  }

  static get inputSelector() {
    return ".card-input";
  }

  static get selector() {
    return ".credit-card-validator-widget";
  }

  static get cardIconSelector() {
    return ".card-icon";
  }

  static get resultSelector() {
    return ".validation-result";
  }

  bindToDOM() {
    this.parentEl.innerHTML = CreditCardValidatorWidget.markup;

    this.element = this.parentEl.querySelector(
      CreditCardValidatorWidget.selector,
    );
    this.validateButton = this.element.querySelector(
      CreditCardValidatorWidget.validateButtonSelector,
    );
    this.input = this.element.querySelector(
      CreditCardValidatorWidget.inputSelector,
    );
    this.cardIcons = this.element.querySelectorAll(
      CreditCardValidatorWidget.cardIconSelector,
    );
    this.resultElement = this.element.querySelector(
      CreditCardValidatorWidget.resultSelector,
    );

    this.validateButton.addEventListener("click", this.onValidate);
  }

  onValidate() {
    const cardNumber = this.input.value.trim();

    if (!cardNumber) {
      this.showResult("Please enter a card number", "error");
      this.resetCardIcons();
      return;
    }

    const validation = validateCreditCard(cardNumber);

    if (validation.isValid) {
      this.showResult(
        `Valid ${validation.paymentSystem || "unknown"} card`,
        "success",
      );
      this.highlightCardIcon(validation.paymentSystem);
    } else {
      this.showResult("Invalid card number", "error");
      this.resetCardIcons();
    }
  }

  showResult(message, type) {
    this.resultElement.textContent = message;
    this.resultElement.className = `validation-result ${type}`;
  }

  highlightCardIcon(paymentSystem) {
    // Reset all icons first
    this.resetCardIcons();

    // Highlight the matching payment system icon
    if (paymentSystem) {
      const targetIcon = this.element.querySelector(
        `[data-card-type="${paymentSystem}"]`,
      );
      if (targetIcon) {
        targetIcon.classList.add("active");
      }
    }
  }

  resetCardIcons() {
    this.cardIcons.forEach((icon) => {
      icon.classList.remove("active");
    });
  }
}
