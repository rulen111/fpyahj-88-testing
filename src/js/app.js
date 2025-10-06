import { CreditCardValidatorWidget } from "./widget";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");
  if (container) {
    const widget = new CreditCardValidatorWidget(container);
    widget.bindToDOM();
  }
});
