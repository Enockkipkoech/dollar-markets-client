import { Box, ClickAwayListener, styled, useTheme } from "@mui/material";
import React from "react";
import Image from "next/image";
import { BlackTypo, GreyTypo } from "@/styles/Typos";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import CloseSharpIcon from "@mui/icons-material/CloseSharp";
import { useRouter } from "next/router";

const InnerBoxWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  position: "relative",
  width: "350px",
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  fontFamily: "Inter",
  padding: "35px 20px",
  header: {
    fontSize: "11px",
    fontWeight: "400",
    color: "#9B9B9B",
  },
  [theme.breakpoints.down("sm")]: {
    width: "90vw",
    height: "auto",
  },
  ".img-close": {
    position: "absolute",
    right: "15px",
    top: "20px",
  },
}));

interface SelectModalProps {
  onClose: () => void;
  handlePaymentChange: (paymentMethod: string) => void;
}

const SelectModal: React.FC<SelectModalProps> = ({
  onClose,
  handlePaymentChange,
}) => {
  const theme = useTheme();

  const router = useRouter();
  return (
    <Box
      sx={{
        backdropFilter: "blur(1px)",
        backgroundColor: "#00000040",
        display: "flex",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 102,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <InnerBoxWrapper
          sx={{
            background: theme.palette.background.paper,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              padding: "0 10px",
            }}
          >
            <header>Payment Method</header>
            <CloseSharpIcon
              onClick={onClose}
              className="img-close"
              sx={{ color: "#415156" }}
            />
          </Box>
          <Box
            sx={{
              p: "18px 10px 18px 10px",
              background: theme.palette.cardBg.main,
              mt: "15px",
              display: "flex",
              borderRadius: "5px",
              justifyContent: "space-between",
              width: "100%",
              border: "1px solid #00000013",
              cursor: "pointer"
            }}
            onClick={() => handlePaymentChange("mpesa")}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Box>
                <Image src="/mpesa.png" width={53} height={21} alt="" />
              </Box>
              <BlackTypo>Pay with M-Pesa</BlackTypo>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {" "}
              <GreyTypo>Recommended</GreyTypo>
              <KeyboardArrowRightIcon
                sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              p: "18px 10px 18px 10px",
              background: theme.palette.cardBg.main,
              mt: "20px",
              display: "flex",
              borderRadius: "5px",
              justifyContent: "space-between",
              width: "100%",
              border: "1px solid #00000013",
              cursor: "pointer"

            }}
            onClick={() => handlePaymentChange("card")}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Box>
                <Image src="/card.svg" width={53} height={21} alt="" />
              </Box>
              <BlackTypo>Pay with Card</BlackTypo>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {" "}
              <KeyboardArrowRightIcon
                sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              p: "18px 10px 18px 10px",
              background: theme.palette.cardBg.main,
              mt: "20px",
              display: "flex",
              borderRadius: "5px",
              justifyContent: "space-between",
              width: "100%",
              border: "1px solid #00000013",
              cursor: "pointer"
            }}
            onClick={() => router.push("/instant-pay/ip2p")}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Box>
                <Image src="/card.svg" width={53} height={21} alt="" />
              </Box>
              <BlackTypo>Use iP2P</BlackTypo>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {" "}
              <KeyboardArrowRightIcon
                sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
              />
            </Box>
          </Box>
        </InnerBoxWrapper>
      </ClickAwayListener>
    </Box>
  );
};

export default SelectModal;
