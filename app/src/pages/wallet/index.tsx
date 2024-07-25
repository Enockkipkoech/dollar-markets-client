import React from "react";
import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { Box, Tab, Tabs } from "@mui/material";
import FiatWallet from "./fiatWallet";
import CryptoWallet from "./cryptoWallet";

const Wallets = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <DefaultLayout pageTitle="Wallet">
      <AuthRequireWrapper>
        <Box sx={{ width: "100%" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            TabIndicatorProps={{
              style: {
                backgroundColor: "#D6FC3E",
                borderRadius: "15px",
                height: "3px",
              },
            }}
          >
            <Tab
              sx={{
                textTransform: "none",
                fontFamily: "DM Sans, Montserrat",
                fontSize: "16px",
                fontWeight: "600",
              }}
              label="Fiat"
            />
            <Tab
              sx={{
                textTransform: "none",
                fontFamily: "DM Sans, Montserrat",
                fontSize: "16px",
                fontWeight: "600",
              }}
              label="Crypto"
            />
          </Tabs>

          {value == 0 && <FiatWallet />}
          {value == 1 && <CryptoWallet />}
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Wallets;
