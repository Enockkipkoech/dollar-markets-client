export * from "./provider";

export const formattedNumber = (num?: number) => {
  if (num === 0 || num == undefined || num == null) return "0.00";
  return new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};
