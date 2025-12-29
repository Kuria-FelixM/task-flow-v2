export interface PaymentResult {
  success: boolean
  transactionId?: string
  message: string
}

export async function processPayment(
  cardNumber: string,
  expiryDate: string,
  cvv: string,
  amount: number,
): Promise<PaymentResult> {
  // Simulate payment processing
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock validation
      if (!cardNumber || !expiryDate || !cvv) {
        resolve({
          success: false,
          message: "Payment information incomplete",
        })
        return
      }

      // Simulate successful payment with random transaction ID
      const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

      resolve({
        success: true,
        transactionId,
        message: "Payment processed successfully",
      })
    }, 2000)
  })
}

export function validateCardNumber(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\s/g, "")
  return /^\d{16}$/.test(cleaned)
}

export function validateExpiryDate(expiryDate: string): boolean {
  return /^\d{2}\/\d{2}$/.test(expiryDate)
}

export function validateCVV(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv)
}
