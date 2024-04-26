import React from "react";
import { Box, ClickAwayListener } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  TxId?: string | number;
  successMessage?: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  onClose,
  TxId = "48isojdj4tr8",
  successMessage = "Withdraw Kes. 7,500 from your savings account success.",
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(String(TxId));
  };
  return (
    <Box
      sx={{
        backdropFilter: "blur(1px)",
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        display: "flex",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 100,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            // justifyContent: "center",
            position: "relative",
            width: "330px",
            height: "215px",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            fontFamily: "Inter",
            padding: "0 60px",
            img: {
              position: "absolute",
              right: "20px",
              top: "20px",
              cursor: "pointer",
            },
            header: {
              fontSize: "20px",
              fontWeight: "600",
              color: "#0063F5",
            },
            span: {
              fontSize: "14px",
              fontWeight: "400",
              color: "#393939",
              marginTop: "10px",
              textAlign: "center",
            },
            ".transaction-id": {
              fontSize: "12px",
              fontWeight: "300",
              color: "#6C6C6C",
              display: "flex",
              alignItems: "center",
              svg: {
                marginLeft: "5px",
                cursor: "pointer",
              },
            },
          }}
        >
          <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />

          <CheckCircleOutlineIcon
            sx={{ color: "#0063F5", fontSize: "46px", marginTop: "30px" }}
          />
          <header>Success</header>
          <span>{successMessage}</span>
          <span className="transaction-id">
            Transaction ID: {TxId}
            <ContentCopyOutlinedIcon
              sx={{
                color: "#C9C9C9",
                fontSize: "14px",
                ":hover": { color: "#DCD9CE" },
              }}
              onClick={handleCopy}
            />
          </span>
        </Box>
      </ClickAwayListener>
    </Box>
  );
};

export default SuccessModal;
