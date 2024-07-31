export const formattedNumber = (num?: number, decimals = 2) => {
  if (num === 0 || num == undefined || num == null) return "0.00";
  
  const fixedNum = Number(num).toFixed(decimals); // Ensures the number has exactly 2 decimal places
  return new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(fixedNum));
};

