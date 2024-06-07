import { TableWrapper } from "@/styles/landing-styles";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const commonCellStyle = {
  color: "#111111",
  fontSize: "14px",
  fontWeight: "600",
  fontFamily: "Montserrat",
  gap: "2px"
};
const CryptoTable = () => {
  const rows = [
    {
      id: 1,
      icon: "/landing/binance.svg",
      name: "Binance",
      buy: "+11.48%",
      sell: "-11.48%",
      link: "https://www.binance.com/en/qr/dplk24330b77bcc64dda815ff32e5d807084"
    },
    {
      id: 2,
      icon: "/landing/okx.svg",
      name: "OKX",
      buy: "-1.48%",
      sell: "+1.48%",
      link: "https://www.okx.com/otc/transfer?shareCode=u9uFnDvGwfXqb"
    },
    {
      id: 3,
      icon: "/landing/noones.svg",
      name: "Noones",
      buy: "+11.48%",
      sell: "-11.48%",
      link: "https://noones.com/offer/Ab68mhDbZb1?r=DollarMarkets"
    },
    {
      id: 4,
      icon: "/landing/gate.svg",
      name: "gate io",
      buy: "+11.48%",
      sell: "-11.48%",
      link: "https://www.gate.io/c2c/user/fLU79VyCveWLMPVhgHUHrKAZ3R92WX?from=merchant&is_night=1&is_phone=1&appLang=en&device_type=1"
    }
  ];
  return (
    <TableContainer style={{ backgroundColor: "inherit" }}>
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
        <TableBody>
          {/* map */}
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell component="th" scope="row">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "start",
                    gap: "5px"
                  }}
                >
                  <Image
                    src={row.icon}
                    alt="icon"
                    height={20}
                    width={20}
                    style={{ borderRadius: "50%" }}
                  />
                  {row.name}
                </Box>
              </TableCell>

              <TableCell
                align="left"
                sx={{
                  ...commonCellStyle,
                  color: parseFloat(row.buy) > 0 ? "#5ED5A8" : "#E25C5C"
                }}
              >
                {row.buy}
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  ...commonCellStyle,
                  color: parseFloat(row.sell) > 0 ? "#5ED5A8" : "#E25C5C",
                  width: "50px"
                }}
              >
                {row.sell}
              </TableCell>

              <TableCell
                align="left"
                sx={{
                  ...commonCellStyle,
                  color: "#2752E7",
                  fontSize: "10px"
                  // width: "100px"
                }}
              >
                <Link href={row.link} target="_blank">
                  Start Trading
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CryptoTable;
