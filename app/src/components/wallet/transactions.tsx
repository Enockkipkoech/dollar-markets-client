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

// create prop types for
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
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const theme = useTheme();

  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [updateTransaction, setUpdateTransaction] =
    useState<Transaction | null>(null);

  const handleUpdateModalClose = () => {
    setIsUpdateModalOpen(!isUpdateModalOpen);
  };
  // Local state to manage loading
  const [isLoading, setIsLoading] = useState(propIsLoading);

  const { user } = useAuth();

  useEffect(() => {
    if (propIsLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false); // Set to false after the desired delay
      }, 30000000); // Customize this delay in milliseconds

      return () => clearTimeout(timer); // Cleanup the timer if the component unmounts
    } else {
      setIsLoading(false); // Immediately stop loading if propIsLoading is false
    }
  }, [propIsLoading]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "#FFAB00";
      case "Completed":
        return "#00D25B";
      case "Failed":
        return "lightcoral";
      case "Cancelled":
        return "#FC424A";
      default:
        return "white";
    }
  };

  const getTextColor = (status) => {
    switch (status) {
      case "Pending":
        return "#FFAB00";
      case "Completed":
        return "#00D25B";
      case "Failed":
        return "lightcoral";
      case "Cancelled":
        return "#FC424A";
      default:
        return "white";
    }
  };

  const getIconSrc = (status) => {
    console.log("status", status);
    switch (status) {
      case "deposit":
        return "/up.svg";
      case "Withdrawal":
        return "/withdraw.svg";
      case "Transfer":
        return "/snd.svg";
      default:
        return "/up.svg";
    }
  };

  // TODO: handle pagination
  return (
    <>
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
              <TableCell
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  color: "#575B66",
                  borderBottom: "none",
                }}
              >
                ID
              </TableCell>
              <TableCell
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  color: "#575B66",
                  borderBottom: "none",
                }}
              >
                Type
              </TableCell>
              <TableCell
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  color: "#575B66",
                  display: "flex",
                  alignItems: "center",
                  borderBottom: "none",
                }}
              >
                Amount ({symbol ? symbol : selectedCurrency || "USD"})
              </TableCell>
              <TableCell
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  color: "#575B66",
                  borderBottom: "none",
                  textAlign: "center",
                }}
              >
                Status
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <SkeletonLoader
                  numberOfSkeletons={5}
                  variant="table"
                  delay={87000000}
                />{" "}
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  sx={{
                    fontFamily: "DM Sans, Montserrat",
                    borderBottom: "none",
                  }}
                >
                  Error loading transactions.
                </TableCell>
              </TableRow>
            ) : transactions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  sx={{
                    fontFamily: "DM Sans, Montserrat",
                    borderBottom: "none",
                  }}
                >
                  No transactions found.
                </TableCell>
              </TableRow>
            ) : (
              transactions.map((transaction, index) => (
                <TableRow key={transaction.id}>
                  <TableCell
                    sx={{
                      fontFamily: "DM Sans",
                      color: "#575B66",
                      fontSize: "12px",
                      borderBottom: "none",
                    }}
                  >
                    {index + 1}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "12px",
                      alignItems: "center",
                      width: "95px",
                      borderBottom: "none",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: "4px" }}>
                      <span>{transaction.type} </span>

                      {transaction.type.toLowerCase() === "deposit" ? (
                        <Image
                          src={getIconSrc(transaction.type)}
                          height={10}
                          width={10}
                          alt="statusIcon"
                        />
                      ) : (
                        <Image
                          src={getIconSrc(transaction.type)}
                          height={10}
                          width={10}
                          alt="statusIcon"
                        />
                      )}
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      fontFamily: "DM Sans",
                      fontSize: "12px",
                      color: "#575B66",
                      borderBottom: "none",
                    }}
                  >{` ${formattedNumber(
                    symbol == "USD"
                      ? transaction.amount / rate!
                      : transaction.amount
                  )} `}</TableCell>
                  <TableCell
                    sx={{
                      borderBottom: "none",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: "5px" }}>
                      {transaction.status.toLowerCase() !== "completed" &&
                      user?.userType?.toLowerCase() === "cashier" ? (
                        <>
                          <Button
                            onClick={() => {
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
                        </>
                      ) : null}

                      <Typography
                        sx={{
                          border: `1px solid ${getStatusColor(
                            transaction.status
                          )}`,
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
        </Table>
      </TableContainer>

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
