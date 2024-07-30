import React from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";

import { Transaction } from "../../types/payment";
import { formattedNumber } from "@/utils";

// create prop types for
interface TransactionsTableProps {
  isLoading: boolean;
  isError: boolean;
  transactions: Transaction[];
}

const TransactionsTable = ({
  isLoading,
  isError,
  transactions,
}: TransactionsTableProps) => {
  const theme = useTheme();
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "lightyellow";
      case "Completed":
        return "lightgreen";
      case "Failed":
        return "lightcoral";
      case "Cancelled":
        return "lightgray";
      default:
        return "white";
    }
  };

  const getTextColor = (status) => {
    switch (status) {
      case "Pending":
        return "black";
      case "Completed":
        return "black";
      case "Failed":
        return "lightcoral";
      case "Cancelled":
        return "lightgray";
      default:
        return "white";
    }
  };

  // TODO: handle pagination
  return (
    <TableContainer
      sx={{
        background: theme.palette.cardBg.main,
      }}
      component={Paper}
      style={{ overflowX: "auto" }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontFamily: "DM Sans, Montserrat" }}>ID</TableCell>
            <TableCell sx={{ fontFamily: "DM Sans, Montserrat" }}>
              Type
            </TableCell>
            <TableCell sx={{ fontFamily: "DM Sans, Montserrat" }}>
              Amount
            </TableCell>
            <TableCell sx={{ fontFamily: "DM Sans, Montserrat" }}>
              Status
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <SkeletonLoader numberOfSkeletons={5} variant="table" />{" "}
            </TableRow>
          ) : isError ? (
            <TableRow>
              <TableCell colSpan={6} sx={{ fontFamily: "DM Sans, Montserrat" }}>
                Error loading transactions.
              </TableCell>
            </TableRow>
          ) : transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} sx={{ fontFamily: "DM Sans, Montserrat" }}>
                No transactions found.
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction, index) => (
              <TableRow key={transaction.id}>
                <TableCell sx={{ fontFamily: "Montserrat" }}>
                  {index + 1}
                </TableCell>
                <TableCell sx={{ fontFamily: "Montserrat" }}>
                  {transaction.type}
                </TableCell>
                <TableCell sx={{ fontFamily: "Montserrat" }}>{`${
                  transaction?.fiat?.symbol
                } ${formattedNumber(transaction.amount)} `}</TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      backgroundColor: getStatusColor(transaction.status),
                      padding: "2px",
                      color: getTextColor(transaction.status),
                      borderRadius: "5px",
                      textAlign: "center",
                      fontFamily: "Montserrat",
                      fontSize: "12px",
                    }}
                  >
                    <span>{transaction.status}</span>
                  </Typography>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransactionsTable;
