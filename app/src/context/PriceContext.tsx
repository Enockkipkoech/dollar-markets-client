import React, { createContext, useContext, useState, useEffect } from "react";
import { LayoutProps } from "@/types/IProps";
import axios from "axios";

export type Currency = 
  | "USD" | "KES" | "EUR" | "JPY" | "GBP"
  | "AUD" | "CAD" | "CNY" | "INR" | "NZD"
  | "BRL" | "MXN" | "ZAR" | "RUB" | "SGD"
  | "AED" | "HKD" | "SEK" | "CHF" | "THB";

type PriceContextType = {
  currency: Currency;
  setCurrency: React.Dispatch<React.SetStateAction<Currency>>; 
  convertPrice: (price: number, fromCurrency?: Currency) => number;
  conversionRates: Record<Currency, number>;
  loading: boolean;
  error: string | null;
};

const PriceContext = createContext<PriceContextType>({} as PriceContextType);

export const usePriceContext = () => useContext(PriceContext);

export const PriceProvider: React.FC<LayoutProps> = ({ children }) => {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [conversionRates, setConversionRates] = useState<Record<Currency, number>>({} as Record<Currency, number>);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConversionRates = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`https://api.exchangerate-api.com/v4/latest/USD`);
        setConversionRates(response.data.rates);
      } catch (err) {
        setError("Failed to fetch conversion rates");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConversionRates();
  }, []);

  const convertPrice = (price: number, fromCurrency: Currency = "USD"): number => {
    if (!conversionRates[fromCurrency] || !conversionRates[currency]) return price;
    const convertedPrice = (price / conversionRates[fromCurrency]) * conversionRates[currency];
    return parseFloat(convertedPrice.toFixed(3));
  };

  return (
    <PriceContext.Provider value={{ 
      currency,
      setCurrency,
      convertPrice,
      conversionRates,
      loading,
      error
    }}>
      {children}
    </PriceContext.Provider>
  );
};