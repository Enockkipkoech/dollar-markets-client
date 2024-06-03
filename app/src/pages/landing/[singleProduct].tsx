import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";
import { CryptoTable, MarketAggregator } from "@/components/landing-section";
import RatesCardComponent from "@/components/ratesCard";

const Product = () => {
  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "15px", mt: "4%" }}>
        <RatesCardComponent />
        <Box sx={{ marginTop: "20px" }}>
          <CryptoTable />
        </Box>

        <Box sx={{ marginTop: "20px" }}>
          <MarketAggregator />
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Product;
