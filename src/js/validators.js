/**
 * Validates credit card number using Luhn algorithm
 * @param {string} cardNumber - The credit card number to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isValidCardNumber(cardNumber) {
  // Preprocess and validate the input
  const cleanNumber = cardNumber.replace(/\D/g, "");
  if (cleanNumber.length < 13 || cleanNumber.length > 19) {
    return false;
  }

  // Luhn algorithm implementation
  let sum = 0;
  let isEven = false;

  // Process digits from right to left
  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Detects payment system based on card number prefix
 * @param {string} cardNumber - The credit card number
 * @returns {string|null} - Payment system name or null if unknown
 */
export function detectPaymentSystem(cardNumber) {
  const cleanNumber = cardNumber.replace(/\D/g, "");

  // Visa: starts with 4
  if (/^4/.test(cleanNumber)) {
    return "visa";
  }

  // MasterCard: 2221–2720, 51–55
  if (
    /^5[1-5]/.test(cleanNumber) ||
    /^2(22[1-9]|2[3-6][0-9]|27[0-2][0-9])/.test(cleanNumber)
  ) {
    return "mastercard";
  }

  // Mir: 2200–2204
  if (/^220[0-4]/.test(cleanNumber)) {
    return "mir";
  }

  // American Express: 34, 37
  if (/^3[47]/.test(cleanNumber)) {
    return "amex";
  }

  // Discover: 6011, 644–649, 65
  if (
    /^6011/.test(cleanNumber) ||
    /^64[4-9]/.test(cleanNumber) ||
    /^65/.test(cleanNumber)
  ) {
    return "discover";
  }

  // JCB: 3528–3589
  if (/^35(2[8-9]|[3-5][0-9]|6[0-9]|7[0-9]|8[0-9])/.test(cleanNumber)) {
    return "jcb";
  }

  return null;
}

/**
 * Validates credit card and returns validation result with payment system
 * @param {string} cardNumber - The credit card number to validate
 * @returns {object} - Object with isValid and paymentSystem properties
 */
export function validateCreditCard(cardNumber) {
  const isValid = isValidCardNumber(cardNumber);
  const paymentSystem = isValid ? detectPaymentSystem(cardNumber) : null;

  return {
    isValid,
    paymentSystem,
  };
}
