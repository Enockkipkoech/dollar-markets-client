import { Box, ClickAwayListener } from "@mui/material";
import React from "react";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ open, onClose }) => {
  return (
    <Box
      sx={{
        backdropFilter: "blur(5px)",
        backgroundColor: "rgba(255, 255, 255, 0.01)",
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          <p>Success</p>
        </Box>
      </ClickAwayListener>
    </Box>
  );
};

export default SuccessModal;
