import {
  Box,
  Button,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { format } from "date-fns";

const data = [
  {
    transactionId: "1",
    requesterName: "John Doe",
    amount: 1000,
    asset: "BTC",
    fiat: "USD",
    rate: 30000,
    totalAmount: 0.0333,
    transactionType: "Buy",
    date: "2024-08-08T10:30:00Z",
    paymentMethod: "Card",
    status: "Pending",
    paymentStatus: "Paid",
    paymentDetails: {
      cardHolderName: "John Doe",
      cardNumber: "**** **** **** 1234",
      expiryDate: "12/24",
    },
  },
  {
    transactionId: "2",
    requesterName: "Jane Smith",
    amount: 500,
    asset: "ETH",
    fiat: "EUR",
    rate: 2000,
    totalAmount: 0.25,
    transactionType: "Sell",
    date: "2024-08-07T14:00:00Z",
    paymentMethod: "Card",
    status: "Completed",
    paymentStatus: "Paid",
    paymentDetails: {
      cardHolderName: "Jane Smith",
      cardNumber: "**** **** **** 5678",
      expiryDate: "11/25",
    },
  },
  {
    transactionId: "3",
    requesterName: "Alice Johnson",
    amount: 200,
    asset: "USDT",
    fiat: "GBP",
    rate: 1,
    totalAmount: 200,
    transactionType: "Buy",
    date: "2024-08-06T09:15:00Z",
    paymentMethod: "M-Pesa",
    status: "Pending",
    paymentStatus: "Paid",
    paymentDetails: {
      phoneNumber: "+254712345678",
      transactionId: "MPESA123456",
    },
  },
  {
    transactionId: "4",
    requesterName: "Bob Brown",
    amount: 1500,
    asset: "LTC",
    fiat: "USD",
    rate: 100,
    totalAmount: 15,
    transactionType: "Sell",
    date: "2024-08-05T16:45:00Z",
    paymentMethod: "Card",
    status: "Rejected",
    paymentStatus: "Unpaid",
    paymentDetails: {
      cardHolderName: "Bob Brown",
      cardNumber: "**** **** **** 9101",
      expiryDate: "10/23",
    },
  },
  {
    transactionId: "5",
    requesterName: "Charlie Davis",
    amount: 750,
    asset: "BTC",
    fiat: "USD",
    rate: 30500,
    totalAmount: 0.0246,
    transactionType: "Buy",
    date: "2024-08-04T11:30:00Z",
    paymentMethod: "M-Pesa",
    status: "Completed",
    paymentStatus: "Paid",
    paymentDetails: {
      phoneNumber: "+254723456789",
      transactionId: "MPESA789012",
    },
  },
];

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, "MMMM d, yyyy, h:mm a");
};

const IP2PEqam = () => {
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(data[0]);

  const handleOpen = (row: any) => {
    setSelectedRow(row);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedRow(null);
  };

  return (
    <Box
      sx={{
        padding: "2.5rem",
        background: "#18181C",
        overflowY: "auto",
        maxHeight: "50vh",
        scrollbarColor: "#232329",
        "&::-webkit-scrollbar": {
          width: "0",
          backgroundColor: "#2C2E33",
          borderRadius: "4px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#232329",
          borderRadius: "3px",
          "&:hover": {
            backgroundColor: "#81C784",
          },
        },
      }}
    >
      <TableContainer>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          <Table
            aria-label="simple table"
            sx={{
              td: {
                color: "#6C7293",
                fontFamily: "DM Sans",
                fontWeight: "500",
                fontSize: "14px",
                borderBottomColor: "#2C2E33",
              },
              th: {
                color: "#6C7293",
                fontFamily: "DM Sans",
                fontWeight: "500",
                fontSize: "14px",
                borderBottomColor: "#2C2E33",
              },
              thead: {
                position: "sticky",
                top: 0,
                zIndex: 1,
              },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell>Transaction ID</TableCell>
                <TableCell align="center">Requester Name</TableCell>
                <TableCell align="center">Amount</TableCell>
                <TableCell align="center">Asset</TableCell>
                <TableCell align="center">Fiat</TableCell>
                <TableCell align="center">Rate</TableCell>
                <TableCell align="center">Total Amount</TableCell>
                <TableCell align="center">Transaction Type</TableCell>
                <TableCell align="center">Date</TableCell>
                <TableCell align="center">Payment Method</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Payment Status</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row) => (
                <TableRow key={row.transactionId}>
                  <TableCell component="th" scope="row">
                    {row.transactionId}
                  </TableCell>
                  <TableCell align="center">{row.requesterName}</TableCell>
                  <TableCell align="center">{row.amount}</TableCell>
                  <TableCell align="center">{row.asset}</TableCell>
                  <TableCell align="center">{row.fiat}</TableCell>
                  <TableCell align="center">{row.rate}</TableCell>
                  <TableCell align="center">{row.totalAmount}</TableCell>
                  <TableCell align="center">{row.transactionType}</TableCell>
                  <TableCell align="center">{formatDate(row.date)}</TableCell>
                  <TableCell align="center">{row.paymentMethod}</TableCell>
                  <TableCell align="center">{row.status}</TableCell>
                  <TableCell align="center">{row.paymentStatus}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "10px",
                      }}
                    >
                      {row.status !== "Rejected" &&
                      row.status !== "Completed" ? (
                        <>
                          <Button
                            variant="contained"
                            sx={{
                              backgroundColor: "#4CAF50",
                              color: "#FFFFFF",
                              borderRadius: "20px",
                              "&:hover": {
                                backgroundColor: "#388E3C",
                              },
                            }}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="contained"
                            sx={{
                              backgroundColor: "#F44336",
                              color: "#FFFFFF",
                              borderRadius: "20px",
                              "&:hover": {
                                backgroundColor: "#D32F2F",
                              },
                            }}
                          >
                            Reject
                          </Button>
                          <Button
                            variant="contained"
                            sx={{
                              backgroundColor: "#FFC107",
                              color: "#FFFFFF",
                              borderRadius: "20px",
                              "&:hover": {
                                backgroundColor: "#FFA000",
                              },
                            }}
                          >
                            Pending
                          </Button>
                        </>
                      ) : null}
                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: "#2196F3",
                          color: "#FFFFFF",
                          borderRadius: "20px",
                          "&:hover": {
                            backgroundColor: "#1976D2",
                          },
                        }}
                        onClick={() => handleOpen(row)}
                      >
                        View
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="transaction-details-modal"
          aria-describedby="transaction-details-modal-description"
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              backgroundColor: "#262626",
              border: "2px solid #000",
              boxShadow: 24,
              padding: "16px",
              borderRadius: "8px",
            }}
          >
            {selectedRow && (
              <>
                <Typography
                  id="transaction-details-modal"
                  variant="h6"
                  component="h2"
                  sx={{ color: "#FFFFFF" }}
                >
                  Transaction Details
                </Typography>
                <Typography
                  id="transaction-details-modal-description"
                  sx={{ mt: 2, color: "#A9A9A9" }}
                >
                  <strong>Transaction ID:</strong> {selectedRow.transactionId}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Requester Name:</strong> {selectedRow.requesterName}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Amount:</strong> {selectedRow.amount}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Asset:</strong> {selectedRow.asset}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Fiat:</strong> {selectedRow.fiat}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Rate:</strong> {selectedRow.rate}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Total Amount:</strong> {selectedRow.totalAmount}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Transaction Type:</strong>{" "}
                  {selectedRow.transactionType}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Date:</strong> {formatDate(selectedRow.date)}
                </Typography>
                <Typography sx={{ color: "#A9A9A9" }}>
                  <strong>Payment Method:</strong> {selectedRow.paymentMethod}
                </Typography>
                {selectedRow.paymentMethod === "Card" && (
                  <>
                    <Typography sx={{ color: "#A9A9A9" }}>
                      <strong>Card Holder Name:</strong>{" "}
                      {selectedRow.paymentDetails.cardHolderName}
                    </Typography>
                    <Typography sx={{ color: "#A9A9A9" }}>
                      <strong>Card Number:</strong>{" "}
                      {selectedRow.paymentDetails.cardNumber}
                    </Typography>
                    <Typography sx={{ color: "#A9A9A9" }}>
                      <strong>Expiry Date:</strong>{" "}
                      {selectedRow.paymentDetails.expiryDate}
                    </Typography>
                  </>
                )}
                {selectedRow.paymentMethod === "M-Pesa" && (
                  <>
                    <Typography sx={{ color: "#A9A9A9" }}>
                      <strong>Phone Number:</strong>{" "}
                      {selectedRow.paymentDetails.phoneNumber}
                    </Typography>
                    <Typography sx={{ color: "#A9A9A9" }}>
                      <strong>Transaction ID:</strong>{" "}
                      {selectedRow.paymentDetails.transactionId}
                    </Typography>
                  </>
                )}
                <Button
                  onClick={handleClose}
                  sx={{
                    marginTop: "16px",
                    backgroundColor: "#F44336",
                    color: "#FFFFFF",
                    "&:hover": {
                      backgroundColor: "#D32F2F",
                    },
                  }}
                >
                  Close
                </Button>
              </>
            )}
          </Box>
        </Modal>
      </TableContainer>
    </Box>
  );
};

export default IP2PEqam;
