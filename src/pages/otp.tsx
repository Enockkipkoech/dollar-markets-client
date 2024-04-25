import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { MainTypo, MiniTypo } from "@/styles/Typos";
import {
  styled,
  Box,
  Skeleton,
  SwipeableDrawer,
  Typography,
} from "@mui/material";
import React from "react";

function Otp(props: any) {
  const SvgImage = styled("img")({
    maxWidth: "90%",
    width: "300px",
  });
  const StyledBox = styled("div")(({ theme }) => ({
    backgroundColor: theme.palette.mode === "light" ? "#fff" : "red",
  }));

  const { window } = props;
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  // This is used only for the example
  const container =
    window !== undefined ? () => window().document.body : undefined;

  const Puller = styled("div")(({ theme }) => ({
    width: 30,
    height: 6,
    backgroundColor: theme.palette.mode === "light" ? "green" : "red",
    borderRadius: 3,
    position: "absolute",
    top: 8,
    left: "calc(50% - 15px)",
  }));

  const drawerBleeding = 56;

  return (
    <>
      <DefaultLayout>
        <Box sx={{ textAlign: "center" }}>
          <MainTypo sx={{ pt: 4 }}>Save and earn</MainTypo>
          <SvgImage src="/save.svg" alt="otp" sx={{ mt: 8 }} />
          <MainTypo sx={{ pt: 4, fontSize: "20px" }}>
            Earn up to 6% interest p.a
          </MainTypo>
          <br />
          <br />
          <MiniTypo>Kwachua madollar and earn. Easy free for you</MiniTypo>
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <BlueButton onClick={toggleDrawer(true)}>Explore</BlueButton>
          <SwipeableDrawer
            container={container}
            anchor="bottom"
            open={open}
            onClose={toggleDrawer(false)}
            onOpen={toggleDrawer(true)}
            swipeAreaWidth={drawerBleeding}
            disableSwipeToOpen={false}
            ModalProps={{
              keepMounted: true,
            }}
          >
            <StyledBox
              sx={{
                position: "absolute",
                top: -drawerBleeding,
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
                visibility: "visible",
                right: 0,
                left: 0,
              }}
            >
              <Puller />
              <Typography sx={{ p: 2, color: "text.secondary" }}>
                51 results
              </Typography>
            </StyledBox>
            <StyledBox
              sx={{
                px: 2,
                pb: 2,
                height: "100%",
                overflow: "auto",
              }}
            >
              <Skeleton variant="rectangular" height="100%" />
            </StyledBox>
          </SwipeableDrawer>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default Otp;
