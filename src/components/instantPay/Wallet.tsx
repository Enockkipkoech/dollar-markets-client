import React from "react";
import DefaultLayout from "../layouts";
import {
  Box,
  Button,
  Container,
  Skeleton,
  SwipeableDrawer,
  styled
} from "@mui/material";
import {
  BigWhiteTypo,
  CardWhiteTypo,
  MainTypo,
  MiniTypo
} from "@/styles/Typos";
import { BlueButton, WhiteButton } from "@/styles/Buttons";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import { CharacterInput, PhoneInput } from "@/styles/Inputs";
import { useRouter } from "next/router";
import InstantOtpModal from "../modals/instantOtpModal";

const WelcomePage = (props: any) => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");
  const [isOtpModalOpen, setIsOtpModalOpen] = React.useState(false);
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [OtpValue, setOtpValue] = React.useState("");
  const router = useRouter();
  const toggleOtpWithdrawModal = (newOpen: boolean) => () => {
    setIsOtpModalOpen(newOpen);
  };
  // const { window } = props;
  // const container =
  //   window !== undefined ? () => window().document.body : undefined;
  // const toggleDrawer = (newOpen: boolean) => () => {
  //   setOpen(newOpen);
  // };
  // const drawerBleeding = 56;
  // const StyledBox = styled("div")(({ theme }) => ({
  //   backgroundColor: theme.palette.mode === "light" ? "#fff" : "red"
  // }));

  // const Puller = styled("div")(({ theme }) => ({
  //   width: 30,
  //   height: 6,
  //   backgroundColor: theme.palette.mode === "light" ? "green" : "red",
  //   borderRadius: 3,
  //   position: "absolute",
  //   top: 8,
  //   left: "calc(50% - 15px)"
  // }));
  // const handleChange = (index: number, newValue: string) => {
  //   // Limit input to 4 characters
  //   if (newValue.length > 4) return;
  //   // Update the value of the input field
  //   const newValueArray = [...value];
  //   newValueArray[index] = newValue;
  //   setValue(newValueArray.join(""));
  //   // Move cursor to the next input if the current input is filled
  //   if (newValue.length === 1 && index < 3) {
  //     const nextInput = document.getElementById(
  //       `input-${index + 1}`
  //     ) as HTMLInputElement;
  //     if (nextInput) {
  //       nextInput.focus();
  //       nextInput.selectionStart = nextInput.selectionEnd = 0;
  //     }
  //   }
  // };
  return (
    <DefaultLayout pageTitle="Explore services">
      <Box sx={{ background: "#F8F9FA", p: "2%", mt: "4%" }}>
        <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
          <CardWhiteTypo>Welcome Felix,</CardWhiteTypo>
          <BigWhiteTypo sx={{ mt: "4%" }}>
            Start Earning With Dolar Makerts
          </BigWhiteTypo>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "4%" }}
          >
            <WhiteButton
              sx={{ height: "30px", alignSelf: "self-end" }}
              onClick={toggleOtpWithdrawModal(true)}

              // onClick={toggleDrawer(true)}
            >
              Start Now
            </WhiteButton>
            <Image src="/dollar.png" width={74} height={41} alt="" />
          </Box>
        </Box>
        {/* <SwipeableDrawer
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
                color: "#0063F5",
                textAlign: "center"
              }}
            >
              Explore Services
            </MainTypo>
            <br />
            <MiniTypo
              sx={{
                pl: 2,
                fontSize: "14px",
                color: "#6C757D",
                textAlign: "left"
              }}
            >
              To earn, save, and be rewarded in BTC....
            </MiniTypo>
            <br />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                justifyContent: "center"
              }}
            >
              <img src="/explorer/btc.svg" alt="bitcoin" />
            </Box>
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
                  height: "54px",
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

            <br />
            <Container>
              {[...Array(4)].map((_, index) => (
                <CharacterInput
                  key={index}
                  type="number"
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
              onClick={() => router.push("/instant-pay/wallet")}
            >
              Continue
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
        </SwipeableDrawer> */}
        <InstantOtpModal
          isOtpModalOpen={isOtpModalOpen}
          onClose={toggleOtpWithdrawModal(false)}
          onOpen={toggleOtpWithdrawModal(true)}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          OtpValue={OtpValue}
          setOtpValue={setOtpValue}
        />
      </Box>
    </DefaultLayout>
  );
};

export default WelcomePage;
