import {
  Modal,
  Box,
  Typography,
  Backdrop,
  Fade,
  Button,
  styled,
} from "@mui/material";
import React from "react";

import { Transaction } from "../../types/payment";
import { CopyIcon, XIcon } from "lucide-react";
import { formattedNumber } from "@/utils";
import { BlueButton } from "@/styles/Buttons";
import { CASHEIR_MARK_AS_COMPLETED } from "@/queries/payment";
import { useMutation } from "@apollo/client";
import toast from "react-hot-toast";

const style = {
  width: "23.375rem",
  bgcolor: "#212126",
  borderRadius: "0.3rem",
  p: 2,
};

interface UpdateTransactionCashierProps {
  open: boolean;
  handleClose: () => void;
  transaction: Transaction;
  refetch?: () => void;
}
const UpdateTransactionCashier: React.FC<UpdateTransactionCashierProps> = ({
  open,
  handleClose,
  transaction,
  refetch,
}) => {
  const [
    markAsCompleted,
    { loading: markAsCompletedLoading, error: markAsCompletedError },
  ] = useMutation(CASHEIR_MARK_AS_COMPLETED);

  const cashierUpdateTransaction = async (action = "complete") => {
    try {
      if (action === "complete") {
        // complete transaction
        const response = await markAsCompleted({
          variables: {
            data: {
              id: `${transaction.id}`,
            },
          },
        });
        console.log("Response: ", response);
      } else {
        // cancel transaction
        console.log("App that looks -----");
      }

      toast.success("Transaction completed successfully");
      handleClose();
    } catch (error) {
      toast.error(
        markAsCompletedError?.message
          ? markAsCompletedError.message
          : "Error performing the action"
      );
    }
    refetch && refetch();
  };
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby={`modal-modal-title-${transaction.id}`}
      aria-describedby={`modal-modal-description-${transaction.id}`}
      closeAfterTransition
      //   slots={{ backdrop: Backdrop }}
      //   slotProps={{
      //     backdrop: {
      //       timeout: 500,
      //     },
      //   }}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Fade in={open}>
        <Box sx={{ ...style, display: "flex", flexDirection: "column" }}>
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: "0.7rem",
                borderBottom: "1px solid #4c4f59",
                p: 1,
              }}
            >
              <Typography
                id={`modal-modal-title-${transaction.id}`}
                variant="h6"
                component="h2"
              >
                Update Transaction
              </Typography>
              <XIcon
                size={24}
                style={{ cursor: "pointer" }}
                onClick={() => handleClose()}
              />
            </Box>
            <Box
              id={`modal-modal-description-${transaction.id}`}
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "0.2rem",
              }}
            >
              {/* transaction type */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography>Transaction Type: </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Typography>{transaction.type}</Typography>
                </Box>
              </Box>
              {/* transaction amounts */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography>Amount: </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Typography>{`${transaction.fiat.symbol} ${formattedNumber(
                    transaction.amount
                  )}`}</Typography>
                </Box>
              </Box>
              {/* User Phone Number */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography>User Phone: </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Typography>{transaction.user.phone}</Typography>
                  <CopyIcon size={16} style={{ cursor: "pointer" }} />
                </Box>
              </Box>
              {/* Name */}

              {transaction.user.firstName && transaction.user.lastName && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography>Name: </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Typography>{`${transaction.user.firstName} ${transaction.user.lastName}`}</Typography>
                  </Box>
                </Box>
              )}
              {/*  */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography>Invoice Number: </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Typography>{transaction.invoiceNumber}</Typography>
                  <CopyIcon size={16} style={{ cursor: "pointer" }} />
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography>Status:</Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Typography>{transaction.status}</Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <CancelButton>CANCEL</CancelButton>
            <CompleteButton
              onClick={() => {
                cashierUpdateTransaction("complete");
              }}
            >
              COMPLETE
            </CompleteButton>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default UpdateTransactionCashier;

export const CompleteButton = styled(BlueButton)({
  fontSize: "14px",

  ":disabled": {
    background: "#575B66",
    color: "#18181C",
  },
});

export const CancelButton = styled(BlueButton)({
  fontSize: "14px",
  background: "#1c2130",
  color: "#959595",
  marginTop: "20px",
  border: "1px solid #575B66",
  ":hover": {
    background: "transparent",
    color: "#575B66",
  },
});
