import React from "react";
import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { Box, Tab, Tabs } from "@mui/material";
import FiatWallet from "./fiatWallet";
import CryptoWallet from "./cryptoWallet";
import DollarWallet from "./dollarWallet";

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
             icon={<img src="/TI.svg" alt="Local Currency" style={{ width: 9, height: 9, position: "absolute", right: -4, top: 25 }} />}
              iconPosition="start"
              sx={{
                textTransform: "none",
                fontFamily: "DM Sans, Montserrat",
                fontSize: "14px",
                fontWeight: "400",

              }}
              label="Local Currency"
            />
            <Tab
             icon={<img src="/TI.svg" alt="Local Currency" style={{ width: 9, height: 9, position: "absolute", right: 1, top: 25 }} />}
              iconPosition="start"
              sx={{
                textTransform: "none",
                fontFamily: "DM Sans, Montserrat",
                fontSize: "14px",
                fontWeight: "400",
              }}
              label="Crypto"
            />
            <Tab
             icon={<img src="/TI.svg" alt="Local Currency" style={{ width: 9, height: 9, position: "absolute", right: 1, top: 25 }} />}
              iconPosition="start"
              sx={{
                textTransform: "none",
                fontFamily: "DM Sans, Montserrat",
                fontSize: "14px",
                fontWeight: "400",
              }}
              label="Dollars"
            />
          </Tabs>

          {value == 0 && <FiatWallet />}
          {value == 1 && <CryptoWallet />}
          {value == 2 && <DollarWallet />}

        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Wallets;
