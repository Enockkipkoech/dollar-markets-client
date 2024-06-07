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

  // TODO: handle pagination
  return (
    <TableContainer component={Paper} style={{ overflowX: "auto" }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <SkeletonLoader numberOfSkeletons={5} variant="table" />{" "}
            </TableRow>
          ) : isError ? (
            <TableRow>
              <TableCell colSpan={6}>Error loading transactions.</TableCell>
            </TableRow>
          ) : transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>No transactions found.</TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction, index) => (
              <TableRow key={transaction.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{transaction.type}</TableCell>
                <TableCell>{`${transaction?.fiat?.symbol} ${formattedNumber(
                  transaction.amount
                )} `}</TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      backgroundColor: getStatusColor(transaction.status),
                      padding: "2px",
                      borderRadius: "5px",
                      textAlign: "center",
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
