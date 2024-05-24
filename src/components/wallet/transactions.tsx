import React from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";

import { Transaction } from "./../../types/payment";

// create prop types for
interface TransactionsTableProps {
  transactions: Transaction[];
}

const TransactionsTable = ({ transactions }: TransactionsTableProps) => {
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
        {transactions.map((transaction, index: number) => (
          <TableRow key={transaction.id}>
            <TableCell>{index + 1}</TableCell>
            <TableCell>{transaction.type}</TableCell>
            <TableCell>{transaction.invoiceNumber}</TableCell>
            <TableCell>{`${transaction.currency.code} ${transaction.amount}`}</TableCell>
            <TableCell>{transaction.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default TransactionsTable;
