import { Box } from "@mui/material";
import React from "react";
import QRCode from "react-qr-code";

const QRCodeComponent: React.FC<{ value: string }> = ({ value }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "80%",
        minWidth: "250px",
        margin: "50px auto 0 auto",
        height: "calc(250px + 50px)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          maxWidth: "inherit",
          minWidth: "inherit",
          height: "auto",
          margin: "0 auto 0 auto",
          padding: "50px 50px 0 50px",
          borderRadius: "20px 20px 0 0",
          background: "#fff",
          position: "relative",
        }}
      >
        <QRCode
          size={256}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          value={value}
          viewBox="0 0 256 256"
        />
        <Box
          sx={{
            position: "absolute",
            display: "flex",
            background: "#fff",
            justifyContent: "center",
            borderRadius: "0 0 20px 20px",
            padding: "25px 4px 5% 5%",
            width: "100%",
            top: "100%",
            left: "50%",
            transform: "translateX(-50%)",
            span: {
              width: "75%",
              wordBreak: "break-all",
              whiteSpace: "normal",
              color: "#000",
              textAlign: "center",
              fontSize: "12px",
            },
          }}
        >
          <span>{value}</span>
        </Box>
      </Box>
    </Box>
  );
};

export default QRCodeComponent;
