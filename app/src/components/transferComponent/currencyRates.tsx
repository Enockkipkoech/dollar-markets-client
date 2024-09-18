import { FlexRowItems } from "@/styles/account-styles";
import { Button, Divider, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import CurrencySelect from "../currencySelectOptions";
import { CountriesData } from "../rates-converter/countries";

const CurrencyComponent = () => {
  const [currencyFrom, setcurrencyFrom] = useState("KES");

  const [currencyTo, setcurrencyTo] = useState("USD");

  const transformedCurrenciesData = () => {
    const currencies: { code: string; label: string; image: string }[] = [];
    CountriesData.forEach((countryObject) => {
      Object.entries(countryObject).forEach(([key, value]) => {
        currencies.push({
          code: key,
          label: value.code,
          image: `https://flagcdn.com/16x12/${value.flag}`,
        });
      });
    });
    return currencies;
  };
  return (
    <CurrencyRates>
      <label>Amount</label>
      <FlexRowItems sx={{ justifyContent: "space-between", width: "100%" }}>
        <CurrencySelect
          selectedCurrencyItem={currencyFrom}
          setSelectedCurrencyItem={setcurrencyFrom}
          selectData={transformedCurrenciesData()}
          id=""
        />

        <input type="number" placeholder="0.00" />
      </FlexRowItems>

      <Divider
        sx={{
          position: "relative",
          width: "100%",
          height: "1px",
          background: "#1E1E24",
          margin: "46px auto",
        }}
      >
        <SwitcherBtn>
          <img src="/Switcher.svg" alt="Switcher" />
        </SwitcherBtn>
      </Divider>

      <FlexRowItems sx={{ justifyContent: "space-between", width: "100%" }}>
        <CurrencySelect
          selectedCurrencyItem={currencyTo}
          setSelectedCurrencyItem={setcurrencyTo}
          selectData={transformedCurrenciesData()}
          id=""
        />
        <input type="number" placeholder="0.00" />
      </FlexRowItems>
    </CurrencyRates>
  );
};

export default CurrencyComponent;

const CurrencyRates = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "#1C1C21E6",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
  //   alignItems: "center",

  img: {
    margin: "0px 10px 0 0 !important",
    width: "24px",
    height: "24px",
  },
  label: {
    fontFamily: "DM Sans",
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#575B66",
  },

  input: {
    outline: "none",
    border: "none",
    background: "#1E1E24",
    color: "#575B66",
    height: "44px",
    width: "120px",
    borderRadius: "8px",
    padding: "0 10px",

    "::placeholder": {},
    ":focus": {
      color: "#fff",
    },
  },
}));

const SwitcherBtn = styled(Button)(() => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50% , -50%)",
  zIndex: 1,
  background: "#1E1E24",
  height: "44px",
  minWidth: "44px",
  borderRadius: "50%",
  color: "#FFFFFF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  img: {
    display: "flex",
    width: "14.55px",
    height: "20px",
    margin: "auto",
  },

  "&:hover": {
    background: "#1E1E24",
  },
}));
