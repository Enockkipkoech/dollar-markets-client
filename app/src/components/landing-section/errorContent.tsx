import {
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Box,
  Typography
} from "@mui/material";
import React from "react";
import { commonCellStyle } from "./MarketAggregator";
import Image from "next/image";

const ErrorContent = () => {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={commonCellStyle}>Icon</TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              <Box sx={{ width: "70px" }}>
                Bank
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
            </TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              <Box sx={{ width: "70px" }}>
                Sell($){" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
            </TableCell>
            <TableCell sx={commonCellStyle}>
              <Box sx={{ width: "70px" }}>
                Buy($){" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
            </TableCell>
            <TableCell sx={commonCellStyle}>
              <Box sx={{ width: "100px" }}>
                Monthly($){" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
            </TableCell>
            <TableCell sx={commonCellStyle}>
              <Box sx={{ width: "70px" }}>
                Chart
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
            </TableCell>
            <TableCell sx={commonCellStyle}>
              <Box sx={{ width: "70px" }}>
                date
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
            </TableCell>
          </TableRow>
        </TableHead>
      </Table>
      <Typography
        sx={{
          color: "#0063F5",
          fontSize: "12px",
          padding: "10px 0",
          textAlign: "center"
        }}
      >
        No data available
      </Typography>
    </TableContainer>
  );
};

export default ErrorContent;
