/* eslint-disable @next/next/no-img-element */
import React from "react";
import { CurrencyBollarTable, TheTable } from "./styles";
import { Box, IconButton } from "@mui/material";

const CurrenciesVsDollar = () => {
  return (
    <>
      <span style={{
        color: "#F4F5F7",
        fontSize: "16px",
        fontWeight: "400",
        fontFamily: "DM Sans",
        display: "flex",
        width: "100%",
        marginLeft: "21px",
        marginTop: "20px",
      }}>Stay Up to Date with Dollar Rates</span>
    <CurrencyBollarTable>
      <h1>FX Data</h1>
      <TheTable>
        <table>
          <thead>
            <tr>
              <td>Currency</td>
              <td>BUY</td>
              <td>SELL</td>
              <td>24H Change</td>
            </tr>
          </thead>
          <tbody>
            {dummyData.map((data, index) => (
              <tr key={index}>
                <td>
                  <img src={data.image} alt={data.code} />
                  {data.code}
                </td>
                <td>{data.code}</td>
                <td>{data.sell}</td>
                <td
                  className="change"
                  style={{ color: Number(data.change) > 0 ? "green" : "red" }}
                >
                  {Number(data.change) > 0
                    ? `+${data.change}%`
                    : `${data.change}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TheTable>
      <IconButton>
        <Box className="subscribe__box">
          <img src="/subscribe.svg" alt="subscribe" />
          <span>Subscribe to our Data Stream to be in the know!</span>
          <img src="/arrow.svg" alt="arrow" />
        </Box>
      </IconButton>
    </CurrencyBollarTable>
    </>
  );
};

export default CurrenciesVsDollar;

const dummyData = [
  {
    code: "KES",
    buy: "129.00",
    sell: "129.11",
    change: "0.17",
    image: "https://flagcdn.com/16x12/ke.png",
  },
  {
    code: "RWF",
    buy: "1311.68",
    sell: "1311.71",
    change: "0.23",
    image: "https://flagcdn.com/16x12/rw.png",
  },
  {
    code: "TZS",
    buy: "2605.00",
    sell: "2605.22",
    change: "-0.86",
    image: "https://flagcdn.com/16x12/tz.png",
  },
  {
    code: "UGX",
    buy: "3713.47",
    sell: "3713.55",
    change: "0.05",
    image: "https://flagcdn.com/16x12/ug.png",
  },
];
