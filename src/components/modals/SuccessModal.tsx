import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { BlueButton } from "@/styles/Buttons";
import { GreyTypo } from "@/styles/Typos";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CloseIcon from "@mui/icons-material/Close";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: "16px",
  boxShadow: 24,
  p: 4,
};

export default function BasicModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <BlueButton onClick={handleOpen}>Complete Transaction</BlueButton>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box sx={{ justifyContent: "flex-end", display: "flex" }}>
            <CloseIcon sx={{ color: "#1899D5" }} />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CheckCircleOutlineIcon
              sx={{ color: "#0063F5", fontSize: "50px", margin: "auto" }}
            />
          </Box>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            color="#0063F5"
            textAlign="center"
            mb={2}
          >
            Success
          </Typography>
          <GreyTypo sx={{ textAlign: "center", fontSize: "12px", mb: 2 }}>
            Deposit Kes. 28,000 to your savings account success.
          </GreyTypo>
          <GreyTypo sx={{ textAlign: "center", fontSize: "12px" }}>
            Transaction ID: 48isojdj4tr8{" "}
          </GreyTypo>
        </Box>
      </Modal>
    </div>
  );
}
