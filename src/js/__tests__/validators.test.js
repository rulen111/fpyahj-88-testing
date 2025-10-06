import {
  isValidCardNumber,
  detectPaymentSystem,
  validateCreditCard,
} from "../validators";

describe("Credit Card Validation", () => {
  describe("isValidCardNumber", () => {
    test("should return false for empty string", () => {
      expect(isValidCardNumber("")).toBe(false);
    });

    test("should return false for too short numbers", () => {
      expect(isValidCardNumber("123456789012")).toBe(false);
    });

    test("should return false for too long numbers", () => {
      expect(isValidCardNumber("12345678901234567890")).toBe(false);
    });

    test("should return false for invalid Luhn checksum", () => {
      expect(isValidCardNumber("1234567890123456")).toBe(false);
    });

    test("should return true for valid Visa card", () => {
      expect(isValidCardNumber("4111111111111111")).toBe(true);
    });

    test("should return true for valid MasterCard", () => {
      expect(isValidCardNumber("5555555555554444")).toBe(true);
    });

    test("should return true for valid American Express", () => {
      expect(isValidCardNumber("378282246310005")).toBe(true);
    });

    test("should return true for valid Mir card", () => {
      expect(isValidCardNumber("2200000000000004")).toBe(true);
    });

    test("should handle spaces and non-digit characters", () => {
      expect(isValidCardNumber("4111 1111 1111 1111")).toBe(true);
      expect(isValidCardNumber("4111-1111-1111-1111")).toBe(true);
    });

    test("should return true for valid Discover card", () => {
      expect(isValidCardNumber("6011111111111117")).toBe(true);
    });

    test("should return true for valid JCB card", () => {
      expect(isValidCardNumber("3530111333300000")).toBe(true);
    });
  });

  describe("detectPaymentSystem", () => {
    test("should detect Visa cards", () => {
      expect(detectPaymentSystem("4111111111111111")).toBe("visa");
      expect(detectPaymentSystem("4000000000000002")).toBe("visa");
    });

    test("should detect MasterCard cards", () => {
      expect(detectPaymentSystem("5555555555554444")).toBe("mastercard");
      expect(detectPaymentSystem("2221000000000009")).toBe("mastercard");
    });

    test("should detect American Express cards", () => {
      expect(detectPaymentSystem("378282246310005")).toBe("amex");
      expect(detectPaymentSystem("371449635398431")).toBe("amex");
    });

    test("should detect Mir cards", () => {
      expect(detectPaymentSystem("2200000000000004")).toBe("mir");
      expect(detectPaymentSystem("2201000000000003")).toBe("mir");
    });

    test("should detect Discover cards", () => {
      expect(detectPaymentSystem("6011111111111117")).toBe("discover");
      expect(detectPaymentSystem("6011000990139424")).toBe("discover");
    });

    test("should detect JCB cards", () => {
      expect(detectPaymentSystem("3530111333300000")).toBe("jcb");
      expect(detectPaymentSystem("3566002020360505")).toBe("jcb");
    });

    test("should return null for unknown payment systems", () => {
      expect(detectPaymentSystem("1234567890123456")).toBe(null);
    });

    test("should handle spaces and non-digit characters", () => {
      expect(detectPaymentSystem("4111 1111 1111 1111")).toBe("visa");
      expect(detectPaymentSystem("5555-5555-5555-4444")).toBe("mastercard");
    });
  });

  describe("validateCreditCard", () => {
    test("should return valid result for valid Visa card", () => {
      const result = validateCreditCard("4111111111111111");
      expect(result.isValid).toBe(true);
      expect(result.paymentSystem).toBe("visa");
    });

    test("should return invalid result for invalid card", () => {
      const result = validateCreditCard("1234567890123456");
      expect(result.isValid).toBe(false);
      expect(result.paymentSystem).toBe(null);
    });

    test("should return valid result for valid MasterCard", () => {
      const result = validateCreditCard("5555555555554444");
      expect(result.isValid).toBe(true);
      expect(result.paymentSystem).toBe("mastercard");
    });

    test("should return valid result for valid American Express", () => {
      const result = validateCreditCard("378282246310005");
      expect(result.isValid).toBe(true);
      expect(result.paymentSystem).toBe("amex");
    });

    test("should return valid result for valid Mir card", () => {
      const result = validateCreditCard("2200000000000004");
      expect(result.isValid).toBe(true);
      expect(result.paymentSystem).toBe("mir");
    });

    test("should handle empty string", () => {
      const result = validateCreditCard("");
      expect(result.isValid).toBe(false);
      expect(result.paymentSystem).toBe(null);
    });
  });
});
