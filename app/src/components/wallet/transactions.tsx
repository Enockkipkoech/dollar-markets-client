import React from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
} from "@mui/material";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";

import { Transaction } from "../../types/payment";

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
                <TableCell>{`${transaction?.fiat?.symbol} ${transaction.amount} `}</TableCell>
                <TableCell>{transaction.status}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransactionsTable;
