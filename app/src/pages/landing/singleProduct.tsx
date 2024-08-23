import React from "react";
import { Box } from "@mui/material";
import DefaultLayout from "@/components/layouts";
import RatesCardComponent from "@/components/rates-converter";
import { CryptoTable, MarketAggregator } from "@/components/landing-section";

const singleProduct = () => {
  return (
    <DefaultLayout>
      <Box
        sx={{ display: "flex", flexDirection: "column", marginBottom: "20px" }}
      >
        <RatesCardComponent />
        <Box sx={{ marginTop: "20px" }}>
          <CryptoTable />
        </Box>
        <Box
          sx={{
            marginTop: "20px",
            padding: "0 0 20px 0",
          }}
        >
          <MarketAggregator />
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default singleProduct;
