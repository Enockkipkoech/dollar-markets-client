import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { Box, Button, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import React from "react";

const PaymentQR = () => {
  const theme = useTheme();
  return (
    <DefaultLayout>
      <AuthRequireWrapper>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "80vh",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              gap: "15px",
              margin: "auto",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "center",
                margin: "auto",
              }}
            >
              <Image
                width={30}
                height={30}
                src="/currency/usdt_circle.png"
                alt="QR Code"
              />

              <Typography
                sx={{
                  fontSize: "18px",
                  fontFamily: "DM Sans, Montserrat",
                  fontWeight: "600",
                }}
              >
                USDT
              </Typography>
              <Typography
                sx={{
                  fontSize: "9.8px",
                  fontFamily: "DM Sans, Montserrat",
                  fontWeight: "normal",
                  padding: "5px 10px",
                  background: theme.palette.cardBg.main,
                  borderRadius: "9px",
                  color: "#6C7293",
                }}
              >
                Polygon
              </Typography>
            </Box>
            <Image width={300} height={300} src="/qr_code.png" alt="QR Code" />
            <Box sx={{ display: "flex", flexDirection: "row", gap: "15px" }}>
              <Button
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "4px",
                  background: theme.palette.cardBg.main,
                  width: "150px",
                  borderRadius: "15px",
                }}
              >
                <Image width={50} height={50} src="/copy.svg" alt="Copy" />
                <Typography>Copy</Typography>
              </Button>
              <Button
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px",
                  borderRadius: "15px",
                  background: theme.palette.cardBg.main,
                  width: "150px",
                }}
              >
                <Image width={50} height={50} src="/share.svg" alt="Share" />
                <Typography>Share</Typography>
              </Button>
            </Box>
          </Box>
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default PaymentQR;
