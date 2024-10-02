// dollarmarkets-client/app/src/components/wallet/transactions.tsx

import React, { useEffect, useState } from "react";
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
  Box,
  Button,
} from "@mui/material";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { Transaction } from "../../types/payment";
import { formattedNumber } from "@/utils";
import Image from "next/image";
import { usePriceContext } from "@/context/PriceContext";
import { useAuth } from "@/context/AuthProvider";
import UpdateTransactionCashier from "../modals/UpdateTransactionCashier";
import { useRouter } from "next/router"; // Import useRouter
import { transform } from "next/dist/build/swc";

// Component props interface
interface TransactionsTableProps {
  isLoading: boolean;
  isError: boolean;
  transactions: Transaction[];
  rate?: number;
  symbol?: string;
  refetch?: () => void;
}

const TransactionsTable = ({
  isLoading: propIsLoading,
  isError,
  transactions,
  rate,
  symbol,
  refetch,
}: TransactionsTableProps) => {
  // Hooks and context
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const theme = useTheme();
  const { user } = useAuth();
  const router = useRouter(); // Initialize useRouter

  // State management
  const [isLoading, setIsLoading] = useState(propIsLoading);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [updateTransaction, setUpdateTransaction] = useState<Transaction | null>(null);

  // Effects
  useEffect(() => {
    if (propIsLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000); // Adjusted to a reasonable delay
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [propIsLoading]);

  // Helper functions
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "#FFAB00";
      case "Completed": return "#00D25B";
      case "Failed": return "lightcoral";
      case "Cancelled": return "#FC424A";
      default: return "white";
    }
  };

  const getTextColor = (status) => {
    switch (status) {
      case "Pending": return "#FFAB00";
      case "Completed": return "#00D25B";
      case "Failed": return "lightcoral";
      case "Cancelled": return "#FC424A";
      default: return "white";
    }
  };

  const getIconSrc = (status) => {
    switch (status.toLowerCase()) {
      case "deposit": return "/up.svg";
      case "withdrawal": return "/withdraw.svg";
      case "transfer": return "/snd.svg";
      default: return "/up.svg";
    }
  };

  // Event handlers
  const handleUpdateModalClose = () => {
    setIsUpdateModalOpen(!isUpdateModalOpen);
  };

  const handleDetailsModalOpen = (transaction: Transaction) => {
    router.push({
      pathname: '/wallet/dollarTxns',
      query: { transaction: JSON.stringify(transaction) },
    });
  };

  // Render functions
  const renderTableHead = () => (
    <TableHead>
      <TableRow>
        {["ID", "Type", `Amount (${symbol || selectedCurrency || "USD"})`, "Status"].map((header) => (
          <TableCell
            key={header}
            sx={{
              fontFamily: "DM Sans",
              fontSize: "12px",
              color: "#575B66",
              borderBottom: "none",
              ...(header === `Amount (${symbol || selectedCurrency || "USD"})` && {
                display: "flex",
                alignItems: "center",
              }),
            }}
          >
            {header}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );

  const renderTableBody = () => (
    <TableBody>
      {isLoading ? (
        <TableRow>
          <SkeletonLoader numberOfSkeletons={5} variant="table" delay={87000000} />
        </TableRow>
      ) : isError ? (
        <TableRow>
          <TableCell colSpan={6} sx={{ fontFamily: "DM Sans, Montserrat", borderBottom: "none" }}>
            Error loading transactions.
          </TableCell>
        </TableRow>
      ) : transactions.length === 0 ? (
        <TableRow>
          <TableCell colSpan={6} sx={{ fontFamily: "DM Sans, Montserrat", borderBottom: "none" }}>
            No transactions found.
          </TableCell>
        </TableRow>
      ) : (
        transactions.map((transaction, index) => (
          <TableRow
            key={transaction.id}
            onClick={() => handleDetailsModalOpen(transaction)}
            style={{ cursor: 'pointer' }}
          >
            <TableCell sx={{ fontFamily: "DM Sans", color: "#575B66", fontSize: "12px", borderBottom: "none" }}>
              {index + 1}
            </TableCell>
            <TableCell sx={{ fontFamily: "DM Sans", fontSize: "12px", alignItems: "center", width: "95px", borderBottom: "none" }}>
              <Box sx={{ display: "flex", gap: "4px" }}>
                <span>{transaction.direction}</span>
                <Image src={

                 ( transaction.direction as string).toLowerCase() === "incoming" ? "/snd.svg" :
                   ( transaction.direction as string).toLowerCase() === "outgoing" ? "/withdraw.svg" :
                     ( transaction.direction as string).toLowerCase() === "Transfer" ? "/snd.svg" : "/up.svg"
                } height={10} width={10} alt="statusIcon"                 
                style={{
                  transform: `rotate(${(transaction.direction as string).toLowerCase() === "outgoing" ? "180deg" : "90deg"})`
                }}/>
              </Box>
            </TableCell>
            <TableCell sx={{ display: "flex", justifyContent: "center", fontFamily: "DM Sans", fontSize: "12px", color: "#575B66", borderBottom: "none" }}>
              {formattedNumber(symbol === "USD" ? transaction.amount / rate! : transaction.amount)}
            </TableCell>
            <TableCell sx={{ borderBottom: "none" }}>
              <Box sx={{ display: "flex", gap: "5px" }}>
                {transaction.status.toLowerCase() !== "completed" && user?.userType?.toLowerCase() === "cashier" && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      setUpdateTransaction(transaction);
                      handleUpdateModalClose();
                    }}
                    sx={{
                      border: `1px solid #fff`,
                      padding: "2px 4px",
                      color: "#fff",
                      borderRadius: "5px",
                      textAlign: "center",
                      fontFamily: "Montserrat",
                      fontSize: "12px",
                      textTransform: "capitalize",
                    }}
                  >
                    <span>Complete</span>
                  </Button>
                )}
                <Typography
                  sx={{
                    border: `1px solid ${getStatusColor(transaction.status)}`,
                    padding: "2px 4px",
                    color: getTextColor(transaction.status),
                    borderRadius: "5px",
                    textAlign: "center",
                    fontFamily: "Montserrat",
                    fontSize: "12px",
                  }}
                >
                  <span>{transaction.status}</span>
                </Typography>
              </Box>
            </TableCell>
          </TableRow>
        ))
      )}
    </TableBody>
  );

  // Component return
  return (
    <>
      <TableContainer
        sx={{ background: theme.palette.cardBg.main }}
        component={Paper}
        style={{ overflowX: "auto" }}
      >
        <Table>
          {renderTableHead()}
          {renderTableBody()}
        </Table>
      </TableContainer>

      {/* Modals */}
      {updateTransaction && (
        <UpdateTransactionCashier
          refetch={refetch}
          open={isUpdateModalOpen}
          transaction={updateTransaction}
          handleClose={handleUpdateModalClose}
        />
      )}
    </>
  );
};

export default TransactionsTable;