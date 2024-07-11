import { BlueButton } from "@/styles/Buttons";
import { Box, ClickAwayListener } from "@mui/material";
import React from "react";

const SvgIcon = () => {
  return (
    <svg
      width="65"
      height="64"
      viewBox="0 0 65 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0.5 32C0.5 23.5131 3.87142 15.3737 9.87258 9.37258C15.8737 3.37142 24.0131 0 32.5 0C40.9869 0 49.1263 3.37142 55.1274 9.37258C61.1286 15.3737 64.5 23.5131 64.5 32C64.5 40.4869 61.1286 48.6263 55.1274 54.6274C49.1263 60.6286 40.9869 64 32.5 64C24.0131 64 15.8737 60.6286 9.87258 54.6274C3.87142 48.6263 0.5 40.4869 0.5 32ZM30.6739 45.696L49.0973 22.6645L45.7693 20.0021L30.0595 39.6331L18.932 30.3616L16.2013 33.6384L30.6739 45.696Z"
        fill="#26C99B"
      />
    </svg>
  );
};

interface Ip2pPostAdModalProps {
  onClose: () => void;
}

const Ip2pPostAdModal: React.FC<Ip2pPostAdModalProps> = ({ onClose }) => {
  return (
    <Box
      sx={{
        backdropFilter: "blur(1px)",
        backgroundColor: "#131316E5", //#00000040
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
        <Box
          sx={{
            position: "absolute",
            background: "#18181C",
            width: "90%",
            height: "auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            gap: "10px",
            borderRadius: "8px",

            h2: {
              fontFamily: "DM Sans",
              fontWeight: "700",
              fontSize: "14px",
              color: "#FFFFFF",
            },
            p: {
              fontFamily: "DM Sans",
              fontWeight: "400",
              fontSize: "10px",
              color: "#575B66",
            },

            "@media (min-width: 600px)": {
              width: "350px",
              left: "50%",
              transform: "translateX(-50%)",
            },
            "@media (max-width: 599px)": {
              width: "90%",
              left: "0",
              transform: "none",
            },
          }}
        >
          <SvgIcon />
          <h2>AD Created</h2>
          <p>AD created successfully. Pending Approval</p>
          <BlueButton onClick={onClose}>Close</BlueButton>
        </Box>
      </ClickAwayListener>
    </Box>
  );
};

export default Ip2pPostAdModal;
