import DefaultLayout from "@/components/layouts";
import { Box, SwipeableDrawer, Typography, styled } from "@mui/material";

import React from "react";

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
}

const AccountDetails = (props: Props) => {
  const InnerDrawer = styled(Box)(() => ({
    height: "200px",
    overflow: "auto",
    color: "black",
    background: "red",
    borderTopLeftRadius: "30px",
    borderTopRightRadius: "30px",
  }));

  const [open, setOpen] = React.useState(true);
  const { window } = props;

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container =
    window !== undefined ? () => window()?.document.body : undefined;
  return (
    <DefaultLayout>
      <SwipeableDrawer
        anchor="bottom"
        container={container}
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        ModalProps={{
          keepMounted: true,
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
