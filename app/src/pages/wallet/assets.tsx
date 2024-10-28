import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { formattedNumber } from "@/utils";
import { usePriceContext } from "@/context/PriceContext";

interface TabContentProps {
  tokens: any[];
  selectedCurrency: string;
}

const AssetsData: React.FC<TabContentProps> = ({
  tokens,
  selectedCurrency,
}) => {
  const { convertPrice } = usePriceContext();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        background: "#18181C",
        padding: "15px 10px",
        borderRadius: "8px",
      }}
    >
      {tokens.map((item: any, index: number) => {
        return (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              background: "#1C1C21",
              padding: "13px",
              borderRadius: "10px",
              alignItems: "center",
              cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
                },
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Image
                  src={`/currency/${item.symbol}.svg`}
                  width={45}
                  height={44}
                  alt={item.symbol}
                />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "14px",
                      color: "#FFFFFF",
                      fontWeight: "400",
                    }}
                  >
                    {item.symbol}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "10px",
                      color: "#575B66",
                      fontWeight: "400",
                    }}
                  >
                    {formattedNumber(convertPrice(item.info.price))}&nbsp;{" "}
                    {item.info.percent_change_24h > 0 ? (
                      <span
                        style={{
                          fontFamily: "DM Sans",
                          fontSize: "10px",
                          color: "#40BF6A",
                          fontWeight: "400",
                        }}
                      >
                        &nbsp;(
                        {formattedNumber(item.info.percent_change_24h)}%)
                      </span>
                    ) : (
                      <span
                        style={{
                          fontFamily: "DM Sans",
                          fontSize: "10px",
                          color: "#FC424A",
                          fontWeight: "400",
                        }}
                      >
                        &nbsp;(
                        {formattedNumber(item.info.percent_change_24h)}%)
                      </span>
                    )}
                  </Typography>
                </Box>
              </Box>
            </Box>
            {/* Requested to be removed since we cant track the trend for price graph */}

            {/* {item.info.percent_change_24h > 0 ? (
          <Image
            src="/graph.svg"
            width={84}
            height={35}
            alt="Up Trend Graph"
          />
        ) : (
          <Image
            src="/downtrend.svg"
            width={84}
            height={35}
            alt="Down Trend Graph"
          />
        )} */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "right",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  color: "#ffff",
                  fontWeight: "400",
                  textAlign: "right",
                }}
              >
                {formattedNumber(item.balance)} {selectedCurrency || "USD"}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  color: "#575B66",
                  fontWeight: "400",
                  textAlign: "right",
                }}
              >
                {formattedNumber(item.amountInUsd)} {selectedCurrency || "USD"}
              </Typography>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default AssetsData;
