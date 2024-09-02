export const ValidateAmount = (value: string): string | null => {
    const amount = parseFloat(value);
    if (isNaN(amount) || amount <= 0) {
      return "Amount must be greater than 1 USD.";
    }
    return null;
  };