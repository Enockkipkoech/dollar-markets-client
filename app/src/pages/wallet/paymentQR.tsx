import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { Box, Button, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import React from "react";
import QRCodeComponent from "./QRCodeComponent";

const PaymentQR = () => {
  const theme = useTheme();

  const qrCodeValue = "https://dollarapp.me";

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
              gap: "1.5rem",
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
                width={18}
                height={18}
                src="/currency/usdt_circle.png"
                alt="QR Code"
              />

              <Typography
                sx={{
                  fontSize: "18px",
                  fontFamily: "DM Sans",
                  fontWeight: "400",
                }}
              >
                USDT
              </Typography>
              <Typography
                sx={{
                  fontSize: "9.8px",
                  fontFamily: "DM Sans",
                  padding: "5px 10px",
                  background: "#212126",
                  borderRadius: "4px",
                  color: "#6C7293",
                  fontWeight: 400,
                }}
              >
                Polygon
              </Typography>
            </Box>
            <QRCodeComponent value={qrCodeValue} />
            {/* <Image width={300} height={300} src="/qr_code.png" alt="QR Code" /> */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
                gap: "15px",
              }}
            >
              <Button
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "4px",
                  background: theme.palette.cardBg.main,
                  width: "100%",
                  borderRadius: "8px",
                }}
              >
                <Image width={33} height={33} src="/copy.svg" alt="Copy" />
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "10px",
                    fontWeight: 400,
                    color: "#575B66",
                  }}
                >
                  Copy
                </Typography>
              </Button>
              <Button
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px",
                  borderRadius: "8px",
                  background: theme.palette.cardBg.main,
                  width: "100%",
                }}
              >
                <Image width={33} height={33} src="/share.svg" alt="Share" />
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "10px",
                    fontWeight: 400,
                    color: "#575B66",
                  }}
                >
                  Share
                </Typography>
              </Button>
            </Box>
          </Box>
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default PaymentQR;
