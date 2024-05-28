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
      icon: "/landing/uganda.svg",
      name: "Binance",
      buy: "-11.48%",
      sell: "+11.48%",
      link: "Start Trading"
    },
    {
      id: 2,
      icon: "/landing/uganda.svg",
      name: "Bybit",
      buy: "-11.48%",
      sell: "+11.48%",
      link: "Start Trading"
    },
    {
      id: 3,
      icon: "/landing/uganda.svg",
      name: "Noones",
      buy: "-11.48%",
      sell: "+11.48%",
      link: "Start Trading"
    },
    {
      id: 4,
      icon: "/landing/uganda.svg",
      name: "gate io",
      buy: "-11.48%",
      sell: "+11.48%",
      link: "Start Trading"
    }
  ];
  return (
    <TableContainer component={Paper} style={{ backgroundColor: "inherit" }}>
      <Table aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={commonCellStyle}></TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              <Box sx={{ width: "50px", border: "1px solid red" }}>Buy</Box>
            </TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              <Box sx={{ width: "50px", border: "1px solid red" }}>Sell</Box>
            </TableCell>

            <TableCell sx={commonCellStyle}>
              <Box sx={{ width: "80px" }}>Trade</Box>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {/* map */}
          <TableRow sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
            <TableCell component="th" scope="row">
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: "5px",
                  border: "1px solid red"
                }}
              >
                <Image
                  src="/landing/uganda.svg"
                  alt="icon"
                  height={20}
                  width={20}
                  style={{ borderRadius: "50%" }}
                />
                Binance
              </Box>
            </TableCell>

            <TableCell
              align="left"
              sx={{
                ...commonCellStyle,
                color: "#5ED5A8"
              }}
            >
              -11.48%
            </TableCell>
            <TableCell
              align="left"
              sx={{
                ...commonCellStyle,
                color: "#E25C5C",
                width: "50px"
              }}
            >
              +11.48%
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
              Start Trading
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CryptoTable;
