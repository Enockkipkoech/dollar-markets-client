import React from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";

import { Transaction } from "../../types/payment";

// create prop types for
interface TransactionsTableProps {
  isLoading: boolean;
  isError: boolean;
  transactions: Transaction[];
}

const TransactionsTable = ({ isLoading, isError, transactions }: TransactionsTableProps) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>ID</TableCell>
          <TableCell>Type</TableCell>
          <TableCell>Inv</TableCell>
          <TableCell>Amount</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>User</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <SkeletonLoader numberOfSkeletons={5} variant="table" />          </TableRow>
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
              <TableCell>{transaction.id}</TableCell>
              <TableCell>{transaction.type}</TableCell>
              <TableCell>
                {transaction.invoiceNumber}
              </TableCell>
              <TableCell>{`${transaction.amount} `}</TableCell>
              <TableCell>{transaction.status}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default TransactionsTable;
