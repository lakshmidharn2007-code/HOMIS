export interface MedicationOrderPriceInput {
  quantity: number;
  unitPrice: number;
}

export function calculateMedicationOrderTotals(items: MedicationOrderPriceInput[], taxRate = 0.05) {
  const subtotalAmount = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const taxAmount = Number((subtotalAmount * taxRate).toFixed(2));
  const totalAmount = Number((subtotalAmount + taxAmount).toFixed(2));

  return {
    subtotalAmount,
    taxAmount,
    totalAmount
  };
}

