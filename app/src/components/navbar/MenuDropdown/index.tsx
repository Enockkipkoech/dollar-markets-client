import React, { useState } from "react";
import Image from "next/image";
import { Box, Modal, Fade, Backdrop, Button, useTheme } from "@mui/material";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const DropDown = () => {
  const router = useRouter();
  const LogoutFx = () => {
    Cookies.remove("token");
    router.push("/");
  };

  const is_authenticated = Cookies.get("token");

  return (
    <>
      {is_authenticated ? (
        <>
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
            <Box sx={{ pt: 1, cursor: "pointer" }} onClick={() => LogoutFx()}>
              Sign Out
            </Box>
          </Box>
        </>
      ) : (
        <>
          <Button sx={{ p: 0 }} onClick={() => router.push("/")}>
            Sign In
          </Button>
        </>
      )}
    </>
  );
};

const ModalWithDropdown = () => {
  const router = useRouter();
  const theme = useTheme();

  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ display: "flex" }}>
      <MoreVertIcon
        sx={{
          color: router.pathname.startsWith("/profile")
            ? theme.palette.secondary.main
            : theme.palette.primary.main,
        }}
        onClick={handleOpen}
      />
      {/* <Image
        src="/nav/menu.svg"
        alt="menu icon"
        width={20}
        height={20}
        onClick={handleOpen}
        style={{ cursor: "pointer" }}
      /> */}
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
    </Box>
  );
};

export default ModalWithDropdown;
