import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box, SwipeableDrawer, Typography, styled } from "@mui/material";

const AccountDetails = () => {
  const InnerDrawer = styled(Box)(() => ({
    height: "200px",
    overflow: "auto",
    color: "black",
    borderTopLeftRadius: "30px",
    borderTopRightRadius: "30px",
  }));

  const [open, setOpen] = React.useState(true);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <DefaultLayout>
      <SwipeableDrawer
        anchor="bottom"
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          ".MuiDrawer-paper": {
            borderTopLeftRadius: "30px",
            borderTopRightRadius: "30px",
          },
        }}
      >
        <InnerDrawer
          sx={{
            px: 2,
            pb: 2,
          }}
        >
          <Typography variant="h5">Swipe up</Typography>
          <Typography variant="body2">
            You can swipe up from the bottom to open the drawer
          </Typography>
        </InnerDrawer>
      </SwipeableDrawer>
    </DefaultLayout>
  );
};

export default AccountDetails;
