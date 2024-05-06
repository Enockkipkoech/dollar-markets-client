import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { MainTypo, MiniTypo } from "@/styles/Typos";
import {
  styled,
  Box,
  Skeleton,
  SwipeableDrawer,
  Button,
  Drawer
} from "@mui/material";
import * as React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { CharacterInput, Container, PhoneInput } from "@/styles/Inputs";
import { useRouter } from "next/router";

function Otp(props: any) {
  const router = useRouter();
  const SvgImage = styled("img")({
    maxWidth: "90%",
    width: "300px"
  });
  const StyledBox = styled("div")(({ theme }) => ({
    backgroundColor: theme.palette.mode === "light" ? "#fff" : "red"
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
    left: "calc(50% - 15px)"
  }));

  const drawerBleeding = 56;

  const [value, setValue] = React.useState("");

  const handleChange = (index: any, newValue: any) => {
    // Limit input to 4 characters
    if (newValue.length > 4) return;

    // Update the value of the input field
    const newValueArray = [...value];
    newValueArray[index] = newValue;
    setValue(newValueArray.join(""));
  };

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
          <MiniTypo sx={{ width: "50%", fontSize: "12px" }}>
            Kwachua madollar and earn. Easy free for you
          </MiniTypo>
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
            onOpen={toggleDrawer(false)}
            swipeAreaWidth={drawerBleeding}
            disableSwipeToOpen={true}
            sx={{
              maxWidth: "400px",
              borderTopLeftRadius: "28px",
              borderTopRightRadius: "28px",
              ".MuiDrawer-paper": {
                borderTopLeftRadius: "30px",
                borderTopRightRadius: "30px"
              }
            }}
            ModalProps={{
              keepMounted: true
            }}
          >
            <StyledBox
              sx={{
                borderTopLeftRadius: "28px",
                borderTopRightRadius: "28px",
                visibility: "visible",
                minHeight: "400px"
              }}
            >
              <Puller />
              <Box sx={{ p: 2, display: "flex", flexDirection: "row-reverse" }}>
                <Box>
                  <CloseIcon
                    onClick={toggleDrawer(false)}
                    sx={{ color: "#1899D5" }}
                  />
                </Box>
              </Box>
              <MainTypo
                sx={{
                  pl: 4,
                  fontSize: "20px",
                  color: "#000",
                  textAlign: "left"
                }}
              >
                Get Started
              </MainTypo>
              <br />
              <MiniTypo
                sx={{
                  pl: 2,
                  fontSize: "14px",
                  color: "#415156",
                  textAlign: "left"
                }}
              >
                Onboard to earn
              </MiniTypo>
              <br />
              <br />
              <MiniTypo
                sx={{
                  pl: 2,
                  fontSize: "14px",
                  color: "#000",
                  textAlign: "left"
                }}
              >
                Phone Number
              </MiniTypo>
              <br />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  width: "90%",
                  margin: "auto",
                  border: "1px "
                }}
              >
                <PhoneInput />
                <Button
                  sx={{
                    background: "#DCD9CE",
                    height: "55px",
                    fontWeight: "400",
                    width: "35%",
                    borderRadius: "10px",
                    borderTopLeftRadius: "0",
                    borderBottomLeftRadius: "0",
                    textTransform: "capitalize",
                    color: "#415156",
                    fontSize: "12px"
                  }}
                >
                  send otp
                </Button>
              </Box>
              <br />
              <MiniTypo
                sx={{
                  pl: 2,
                  fontSize: "12px",
                  color: "#000",
                  textAlign: "left"
                }}
              >
                We&apos;ve sent a OTP to your number.
              </MiniTypo>
              <br />
              <Container>
                {[...Array(4)].map((_, index) => (
                  <CharacterInput
                    key={index}
                    type="text"
                    value={value[index] || ""}
                    onChange={(e) => handleChange(index, e.target.value)}
                  />
                ))}
              </Container>
              <br />
              <MiniTypo
                sx={{
                  pl: 2,
                  fontSize: "10px",
                  color: "#706F6F",
                  textAlign: "left"
                }}
              >
                Didn&apos;t receive code? Resend.
              </MiniTypo>
              <BlueButton
                sx={{ width: "90%", margin: "5%" }}
                onClick={() => router.push("/saveandearn/configure")}
              >
                Continue
              </BlueButton>
              <BlueButton
                sx={{
                  width: "90%",
                  margin: "5%",
                  marginTop: "1%",
                  color: "rgb(0,0,0,0.7)",
                  background: "transparent",
                  fontWeight: "400"
                }}
              >
                cancel
              </BlueButton>
            </StyledBox>
            <StyledBox
              sx={{
                px: 2,
                pb: 2,
                height: "100%",
                overflow: "auto"
              }}
            >
              <Skeleton variant="rounded" height="100%" />
            </StyledBox>
          </SwipeableDrawer>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default Otp;
