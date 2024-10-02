import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { GET_RATES_BY_CATEGORY } from "@/queries/rates";

interface RateProvider {
  updatedAt: string;
  id: string;
  createdAt: string;
  icon: string;
  name: string;
  rates: {
    buy: string;
    sell: string;
    updatedAt: string;
    id: string;
    datePosted: string;
    createdAt: string;
  }[];
}

const commonCellStyle = {
  color: "#FFFFFF",
  fontSize: "14px",
  fontWeight: "600",
  fontFamily: "Montserrat",
  gap: "2px",
};

const CryptoTable = () => {
  const [rates, setRates] = useState<RateProvider[]>([]);

  const { data: ratesData, refetch: refetchRates, loading: ratesLoading, error: ratesError } = useQuery(GET_RATES_BY_CATEGORY, {
    variables: {
      where: {
        name: "Digital App",
      },
    },
  });

  useEffect(() => {
    if (ratesData && ratesData.rateCategories) {
      setRates(ratesData.rateCategories[0].rateProviders);
      // console.log('Fetched Rates:', ratesData.rateCategories[0].rateProviders);
    }
  }, [ratesData,refetchRates]);

  const rows = [
    {
      name: "BINANCE",
      link: "https://www.binance.com/en/qr/dplk24330b77bcc64dda815ff32e5d807084",
    },
    {
      name: "OKX",
      link: "https://www.okx.com/otc/transfer?shareCode=u9uFnDvGwfXqb",
    },
    {
      name: "NOONES",
      link: "https://noones.com/offer/Ab68mhDbZb1?r=DollarMarkets",
    },
    {
      name: "GATE IO",
      link: "https://www.gate.io/c2c/user/fLU79VyCveWLMPVhgHUHrKAZ3R92WX?from=merchant&is_night=1&is_phone=1&appLang=en&device_type=1",
    },
    {
      name: "BYBIT",
      link: "https://www.bybit.com",
    },
    {
      name: "BITGET",
      link: "https://www.bitget.com",
    },
    {
      name: "KUCOIN",
      link: "https://www.kucoin.com",
    },
  ];

  return (
    <TableContainer style={{ backgroundColor: "#18181C" }}>
      <Table aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={commonCellStyle}></TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              <Box sx={{ width: "50px" }}>Buy</Box>
            </TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              <Box sx={{ width: "50px" }}>Sell</Box>
            </TableCell>

            <TableCell sx={commonCellStyle}>
              <Box sx={{ width: "80px" }}>Trade</Box>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody sx={{ background: "#1E1E24" }}>
          {rates.map((rate) => {
            const matchingRow = rows.find((row) => row.name === rate.name);
            const tradeLink = matchingRow?.link || "#"; // Fallback to "#" if no matching link is found

            return (
              <TableRow key={rate.id}>
                <TableCell component="th" scope="row">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "start",
                      gap: "5px",
                    }}
                  >
                    <Image
                      src={rate.icon}
                      alt="icon"
                      height={20}
                      width={20}
                      style={{ borderRadius: "50%" }}
                    />
                    {rate.name}
                  </Box>
                </TableCell>

                <TableCell
                  align="left"
                  sx={{
                    ...commonCellStyle,
                    color: "#5ED5A8",
                  }}
                >
                  {rate.rates[rate.rates.length - 1].buy}
                </TableCell>
                <TableCell
                  align="left"
                  sx={{
                    ...commonCellStyle,
                    color: "#E25C5C",
                    width: "50px",
                  }}
                >
                  {rate.rates[rate.rates.length - 1].sell}
                </TableCell>

                <TableCell
                  align="left"
                  sx={{
                    ...commonCellStyle,
                    color: "#D6FC3E",
                    fontSize: "10px",
                  }}
                >
                  <Link href={tradeLink} target="_blank">
                    Start Trading
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CryptoTable;
