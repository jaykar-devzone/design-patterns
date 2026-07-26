/**
 * ============================================================================
 * PATTERN: Template Method (Behavioral Design Pattern)
 * ============================================================================
 * !LINK: https://drive.google.com/file/d/1f1T9zvHw0fEX601O0L64rH8ZZ5qr-srk/view
 *
 * INTENT:
 * Defines the skeleton of an algorithm in a base class (abstract class)
 * but lets subclasses override specific steps without changing the overall
 * algorithm's structure.
 *
 * KEY COMPONENTS:
 * 1. Abstract Class (PaymentFlow): Defines abstract primitive operations and
 *    the main template method (`sendMoney`).
 * 2. Template Method (`sendMoney`): Controls the fixed sequence of steps.
 * 3. Primitive / Abstract Methods: Must be implemented by concrete classes.
 * 4. Hook Method (`requiresOTPAuthentication`): Optional step with default behavior
 *    that subclasses can optionally override.
 * 5. Concrete Classes (BankTransfer, MerchantPayment): Implement specific steps.
 */

// ============================================================================
// 1. Abstract Class (Base Template)
// ============================================================================
export abstract class PaymentFlow {
  // --- Abstract Primitive Operations ---
  // Subclasses MUST provide implementations for these steps.
  public abstract validateRequest(): void;
  public abstract debitAmount(): void;
  public abstract calculateFees(): void;
  public abstract creditAmount(): void;

  /**
   * Template Method
   * Defines the standard order of steps to execute the payment process.
   * Note: In TypeScript/JS, this method defines the fixed skeleton of the algorithm.
   */
  public sendMoney(): void {
    console.log("--> [START] Initiating Payment Process...");

    // Step 1: Validate request
    this.validateRequest();

    // Step 2: Debit amount (uses hook method internally if needed by subclass)
    this.debitAmount();

    // Step 3: Calculate applicable fees
    this.calculateFees();

    // Step 4: Credit amount to receiver
    this.creditAmount();

    console.log("--> [END] Payment Process Finished.\n");
  }

  /**
   * Hook Method
   * Provides a default implementation (returns false).
   * Subclasses can selectively override this hook to alter step behavior
   * without modifying the main template method structure.
   */
  protected requiresOTPAuthentication(): boolean {
    return false; // Default: OTP authentication not required
  }

  /**
   * Concrete / Common Method
   * Shared by all subclasses without requiring modification.
   */
  public logTransaction(): void {
    console.log("✓ Transaction Logged: Transaction Completed Successfully!\n");
  }
}

// ============================================================================
// 2. Concrete Class: Bank Transfer
// ============================================================================
export class BankTransfer extends PaymentFlow {
  public validateRequest(): void {
    console.log(
      "  [+] BankTransfer: Specific Validation Logic for Bank Transfer",
    );
  }

  public debitAmount(): void {
    console.log(
      "  [+] BankTransfer: Specific Debit Amount Logic for Bank Transfer",
    );
  }

  public calculateFees(): void {
    console.log(
      "  [+] BankTransfer: Specific Fee Calculation Logic (0% Fees applied)",
    );
  }

  public creditAmount(): void {
    console.log(
      "  [+] BankTransfer: Specific Credit Amount Logic (Full amount credited)",
    );
  }
}

// ============================================================================
// 3. Concrete Class: Merchant Payment
// ============================================================================
export class MerchantPayment extends PaymentFlow {
  public validateRequest(): void {
    console.log(
      "  [+] MerchantPayment: Specific Validation Logic for Merchant Payment",
    );
  }

  public debitAmount(): void {
    // Checking hook method to determine if extra authentication step is needed
    if (this.requiresOTPAuthentication()) {
      console.log("  [+] MerchantPayment: Perform OTP Authentication.");
    }
    console.log(
      "  [+] MerchantPayment: Specific Debit Amount Logic for Merchant Payment",
    );
  }

  public calculateFees(): void {
    console.log(
      "  [+] MerchantPayment: Specific Fee Calculation Logic (2% Fees applied)",
    );
  }

  public creditAmount(): void {
    console.log(
      "  [+] MerchantPayment: Specific Credit Amount Logic (Remaining amount credited)",
    );
  }

  /**
   * Overriding Hook Method
   * Enables OTP authentication check for Merchant Payment.
   */
  protected override requiresOTPAuthentication(): boolean {
    return true;
  }
}

// ============================================================================
// 4. Client Code / Execution Demo
// ============================================================================
function runTemplateDemo(): void {
  console.log("================================================");
  console.log("###### Template Method Design Pattern Demo ######");
  console.log("================================================\n");

  // --- Scenario 1: Bank Transfer ---
  console.log("===== 1. Bank Transfer Flow =====");
  const bankTransfer: PaymentFlow = new BankTransfer();
  bankTransfer.sendMoney(); // Invokes Template Method
  bankTransfer.logTransaction(); // Invokes Common Method

  // --- Scenario 2: Merchant Payment ---
  console.log("===== 2. Merchant Payment Flow =====");
  const merchantPayment: PaymentFlow = new MerchantPayment();
  merchantPayment.sendMoney(); // Invokes Template Method
  merchantPayment.logTransaction(); // Invokes Common Method
}

// Execute the demo
runTemplateDemo();
