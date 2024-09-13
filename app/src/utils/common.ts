export const toOneDecimalPlaceWithoutRounding = (num: number): number => {
  // Convert the num to a string
  let numStr = num.toString();

  // Find the position of the decimal point
  let decimalIndex = numStr.indexOf(".");

  // If there's no decimal point, return the num as is
  if (decimalIndex === -1) {
    return num;
  }

  // Extract the portion of the string up to one digit after the decimal point
  let truncatedStr = numStr.slice(0, decimalIndex + 2);

  // Convert the truncated string back to a number
  return Number(truncatedStr);
};

export const formattedNumber = (num?: number, decimals = 2) => {
  if (num === 0 || num == undefined || num == null) return "0.00";

  const fixedNum = Number(num).toFixed(decimals); // Ensures the number has exactly 2 decimal places
  return new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(fixedNum));
};
