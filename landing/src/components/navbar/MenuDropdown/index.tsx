import React, { useState } from "react";
import Image from "next/image";
import { Box, Modal, Fade, Backdrop } from "@mui/material";
import { useRouter } from "next/router";

const DropDown = () => {
  const router = useRouter();

  return (
    <Box
      sx={{
        fontFamily: "Inter",
        paddingX: 2,
        boxShadow: 1,
        p: 2,
        borderRadius: 1,
      }}
    >
      <Box
        sx={{ pb: 1, cursor: "pointer" }}
        onClick={() => router.push("/profile")}
      >
        Profile
      </Box>
      <hr />
      <Box sx={{ pt: 1, cursor: "pointer" }}  onClick={() => router.push("/")}>Sign Out</Box>
    </Box>
  );
};

const ModalWithDropdown = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Image
        src="/nav/menu.svg"
        alt="menu icon"
        width={20}
        height={20}
        onClick={handleOpen}
        style={{ cursor: "pointer" }}
      />
      <Modal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={open}>
          <Box
            sx={{
              position: "absolute",
              top: 35,
              right: 25,
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 2,
              borderRadius: 2,
              outline: 0,
            }}
          >
            <DropDown />
          </Box>
        </Fade>
      </Modal>
    </div>
  );
};

export default ModalWithDropdown;
