import React, { useState } from "react";
import Image from "next/image";
import { Box, Modal, Fade, Backdrop, Button } from "@mui/material";
import { useRouter } from "next/router";
import Cookies from "js-cookie";
import { getSession } from "@/utils/auth-lib";

const DropDown = () => {
  const router = useRouter();
  const LogoutFx = () => {
    Cookies.remove("token");
    router.push("/").then(() => {
      localStorage.removeItem("token");
      router.reload();
    });
  };

  const is_authenticated = getSession();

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
              width: "auto",
            }}
          >
            <Box
              sx={{ pb: 1, cursor: "pointer" }}
              onClick={() => router.push("/profile")}
            >
              Update Profile
            </Box>
            <hr />
            <Box sx={{ pt: 1, cursor: "pointer" }} onClick={() => LogoutFx()}>
              Sign Out
            </Box>
          </Box>
        </>
      ) : (
        <>
          <Button sx={{ p: 0 }} onClick={() => router.push("/auth")}>
            Sign In
          </Button>
        </>
      )}
    </>
  );
};

const ModalWithDropdown = ({ open, handleClose }) => {
  return (
    <Box sx={{ position: "relative" }}>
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
              top: "35px",
              right: "25px",
              bgcolor: "#212126",
              boxShadow: 24,
              p: 2,
              borderRadius: 2,
              outline: 0,
              width: "auto",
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
