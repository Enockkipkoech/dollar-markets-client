import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";
import { CryptoTable, MarketAggregator } from "@/components/landing-section";
import RatesCardComponent from "@/components/rates-converter";

const Product = () => {
  return (
    <DefaultLayout>
      <>
        <RatesCardComponent />
        <Box sx={{ marginTop: "20px" }}>
          <CryptoTable />
        </Box>
        <Box sx={{ marginTop: "20px" }}>
          <MarketAggregator />
        </Box>
      </>
    </DefaultLayout>
  );
};

export default Product;
