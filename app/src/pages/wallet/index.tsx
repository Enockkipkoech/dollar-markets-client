import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box, Tab, Tabs, Tooltip } from "@mui/material";
import FiatWallet from "./fiatWallet";
import CryptoWallet from "./cryptoWallet";
import DollarWallet from "./dollarWallet";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";

const Wallets = () => {
  const [value, setValue] = React.useState(() => {
    const savedTab = localStorage.getItem("currentTab");
    return savedTab ? parseInt(savedTab, 10) : 0;
  });
  const { currency } = usePriceContext();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    localStorage.setItem("currentTab", newValue.toString());
  };

  const tabInfo = [
    // {
    //   label: "Local Currency",
    //   currency: "LOCAL",
    //   tooltip:
    //     "A wallet used to store and manage physical or digital currency issued by a country's government.",
    // },
    {
      label: "Dollars",
      currency: "USD",
      tooltip:
        "A specific type of local currency wallet designed to hold US dollars.",
    },
    {
      label: "Crypto",
      currency: "USD",
      tooltip:
        "A software application or hardware device used to store, send, and receive cryptocurrencies.",
    },
  ];

  return (
    <DefaultLayout pageTitle="Wallet">
      <Box sx={{ width: "100%", mb: 4 }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="wallet tabs"
          TabIndicatorProps={{
            style: {
              backgroundColor: "#D6FC3E",
              borderRadius: "15px",
              height: "3px",
            },
          }}
        >
          {tabInfo.map((tab, index) => (
            <Tab
              key={index}
              icon={
                <Tooltip
                  title={tab.tooltip}
                  arrow
                  // onClick={() => {
                  //   setCurrency(tab.label);
                  // }}
                >
                  <img
                    src="/TI.svg"
                    alt={`${tab.label} info`}
                    style={{
                      width: 9,
                      height: 9,
                      position: "absolute",
                      right: index === 0 ? -4 : 1,
                      top: 25,
                      cursor: "help",
                    }}
                  />
                </Tooltip>
              }
              iconPosition="start"
              sx={{
                textTransform: "none",
                fontFamily: "DM Sans, Montserrat",
                fontSize: "14px",
                fontWeight: "400",
              }}
              label={tab.label}
            />
          ))}
        </Tabs>

        {/* {value === 0 && <FiatWallet />} */}
        {value === 0 && <DollarWallet />}
        {value === 1 && <CryptoWallet />}
      </Box>
    </DefaultLayout>
  );
};

export default withAuth(Wallets);
