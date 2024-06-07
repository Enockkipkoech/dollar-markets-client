import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";
import { CryptoTable, MarketAggregator } from "@/components/landing-section";
import RatesCardComponent from "@/components/rates-converter";

const Product = () => {
  return (
    <DefaultLayout>
      <Box sx={{ marginBottom:"20px"}}>
        <RatesCardComponent />
        <Box sx={{ marginTop: "20px" }}>
          <CryptoTable />
        </Box>
        <Box sx={{ marginTop: "20px", padding:"0 0 20px 0" }}>
          <MarketAggregator />
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Product;
