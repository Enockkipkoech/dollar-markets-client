import React, { useState } from "react";
import Image from "next/image";
import { Box, Button, FormControl, styled } from "@mui/material";
import DefaultLayout from "@/components/layouts";
import InputLabel from "@mui/material/InputLabel";
import { FieldBoxWithAButton, SubPagesWrapper } from "@/styles/common-styles";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FlexColumnItems } from "@/styles/account-styles";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import { BlueButton } from "@/styles/Buttons";
import SuccessModal from "@/components/modals/successModal";
import SelectModal from "@/components/modals/selectModal";

//input to display numbers with commas
export const numberWithCommas = (x: string) => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const Topup = () => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);

  const toggleSuccessModal = () => {
    setIsSuccessModalOpen((prev) => !prev);
  };

  const toggleSelectModal = () => {
    setIsSelectModalOpen((prev) => !prev);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.replace(/,/g, ""); // Remove commas
    setDepositAmount(numberWithCommas(input));
  };

  const handlePaymentChange = (paymentMethod: any) => {
    setSelectedPaymentMethod(paymentMethod);
    setIsSelectModalOpen(false);
  };

  const resetForm = () => {
    setDepositAmount("");
    setSelectedPaymentMethod("");
    setIsSelectModalOpen(false);
  };

  return (
    <DefaultLayout>
      <SubPagesWrapper style={{ height: "75vh" }}>
        <h2
          style={{
            color: "#116DF5",
            marginTop: "30px",
            fontFamily: "Inter",
            fontWeight: "500",
            fontSize: "14px",
          }}
        >
          Topup
        </h2>
        <img
          src="/right.svg"
          alt="topup"
          width="14px"
          height="14px"
          style={{
            color: "transparent",
            marginRight: "90%",
            marginTop: "-4%",
            cursor: "pointer",
          }}
          onClick={resetForm}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            height: "calc(100vh - 470px)",
            "*": {
              color: "#415156",
              fontFamily: "Inter",
            },
            input: {
              border: "none",
              width: "100%",
              textAlign: "center",
              background: "inherit",
              outline: "none",
              fontSize: "22px",
              fontWeight: "700",
            },
            label: {
              fontSize: "10px",
              fontWeight: "400",
            },
          }}
        >
          <input
            type="text"
            placeholder="0.00"
            value={numberWithCommas(depositAmount)}
            onChange={handleInputChange}
          />
          <label>Amount(Kes)</label>
        </Box>

        <FormControl
          style={{
            width: "100%",
            padding: "18px 10px 18px 10px",
            justifyContent: "space-between",
            display: "flex",
            alignItems: "center",
            border: "1px solid #00000013",
            marginBottom: "0px",
            boxShadow: "0px 2px 4px 0px #00000013",
            borderRadius: "5px",
          }}
          onClick={toggleSelectModal}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <InputLabel
              style={{
                marginTop: "0px",
                fontFamily: "Montserrat",
                fontSize: "16px",
                fontWeight: "400",
                color: "#415156",
              }}
            >
              {selectedPaymentMethod === ""
                ? "Payment Method"
                : selectedPaymentMethod === "mpesa"
                ? "Pay with M-Pesa"
                : "Pay with Card"}
            </InputLabel>
          </Box>
          <Box sx={{ display: "flex", marginLeft: "90%" }}>
            <img src="/arrow.svg" alt="mpesa" width="15px" height="15px" />
          </Box>
        </FormControl>

        {isSelectModalOpen && (
          <SelectModal
            onClose={() => setIsSelectModalOpen(false)}
            handlePaymentChange={handlePaymentChange}
          />
        )}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            mt: "30px",
          }}
        >
          {selectedPaymentMethod === "mpesa" && (
            <>
              <FieldBoxWithAButton>
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <h1>Paybill Number</h1>
                  <input type="text" placeholder="857 81 94" />
                </FlexColumnItems>
                <CopyButton>
                  Copy
                  <ContentCopyOutlinedIcon />
                </CopyButton>
              </FieldBoxWithAButton>
              <FieldBoxWithAButton sx={{ mt: "30px" }}>
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <h1>Account Number</h1>
                  <input type="text" placeholder="0712896799" />
                </FlexColumnItems>

                <CopyButton>
                  Copy
                  <ContentCopyOutlinedIcon />
                </CopyButton>
              </FieldBoxWithAButton>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  width: "95%",
                  justifyContent: "space-between",
                  marginTop: "8px",
                }}
              >
                <h1
                  style={{
                    fontSize: "12px",
                    fontFamily: "Inter",
                    fontWeight: "400",
                    color: "#000000",
                  }}
                >
                  You&apos;ll receive
                </h1>
                <h1
                  style={{
                    fontSize: "12px",
                    fontFamily: "Inter",
                    fontWeight: "400",
                  }}
                >
                  0.00 USDT
                </h1>
              </Box>
            </>
          )}
          {selectedPaymentMethod === "card" && (
            <>
              <FieldBoxWithAButton>
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <h1>Email Address</h1>
                  <input type="text" placeholder="eg. janedoe@gmail.com" />
                </FlexColumnItems>
              </FieldBoxWithAButton>
              <FieldBoxWithAButton>
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <h1>Credit Card Number</h1>
                  <input type="text" placeholder="xxxx xxxx xxxx xxxx" />
                </FlexColumnItems>
              </FieldBoxWithAButton>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                <FieldBoxWithAButton>
                  <FlexColumnItems sx={{ gap: "5px" }}>
                    <h1>Expiry Date</h1>
                    <input type="text" placeholder="mm/yy" />
                  </FlexColumnItems>
                </FieldBoxWithAButton>
                <FieldBoxWithAButton>
                  <FlexColumnItems sx={{ gap: "5px" }}>
                    <h1>CVV</h1>
                    <input type="text" placeholder="xxx" />
                  </FlexColumnItems>
                </FieldBoxWithAButton>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  width: "95%",
                  justifyContent: "space-between",
                  marginTop: "8px",
                }}
              >
                <h1
                  style={{
                    fontSize: "12px",
                    fontFamily: "Inter",
                    fontWeight: "400",
                    color: "#000000",
                  }}
                >
                  You&apos;ll receive
                </h1>
                <h1
                  style={{
                    fontSize: "12px",
                    fontFamily: "Inter",
                    fontWeight: "400",
                  }}
                >
                  0.00 USDT
                </h1>
              </Box>
            </>
          )}

          {!selectedPaymentMethod && (
            <>
              <FieldBoxWithAButton sx={{ mb: "10px", marginTop: "0px" }}>
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <h1
                    style={{
                      fontFamily: "Roboto",
                      fontSize: "10px",
                      fontWeight: "300",
                      color: "#6C6C6C",
                    }}
                  >
                    Wallet Address
                  </h1>
                  <input
                    type="text"
                    placeholder="Enter"
                    style={{
                      fontFamily: "Roboto",
                      fontSize: "12px",
                      fontWeight: "400",
                      color: "#415156",
                    }}
                  />
                </FlexColumnItems>
                <CopyButton>
                  Copy
                  <ContentCopyOutlinedIcon />
                </CopyButton>
              </FieldBoxWithAButton>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  width: "95%",
                  mb: "60%",
                  justifyContent: "space-between",
                  gap: "50px",
                  marginTop: "8px",
                }}
              >
                <h1
                  style={{
                    fontSize: "12px",
                    fontFamily: "Inter",
                    fontWeight: "400",
                    color: "#000000",
                  }}
                >
                  You&apos;ll receive
                </h1>
                <h1
                  style={{
                    fontSize: "12px",
                    fontFamily: "Inter",
                    fontWeight: "400",
                  }}
                >
                  0.00 USDT
                </h1>
              </Box>
            </>
          )}

          {selectedPaymentMethod && (
            <>
              <ListHeader
                style={{
                  fontSize: "12px",
                  fontFamily: "Inter",
                  fontWeight: "400",
                  color: "#000000",
                }}
              >
                TERMS
              </ListHeader>
              <ol
                style={{
                  fontFamily: "Inter",
                  fontWeight: "300",
                  fontSize: "12px",
                  color: "#000000",
                  lineHeight: "16px",
                  letterSpacing: "0.5px",
                  listStylePosition: "inside",
                }}
              >
                <li>
                  Wallets should help protect our financial resources from
                  theft.
                </li>
                <li>
                  Wallets should help protect our financial resources from
                  theft.
                </li>
              </ol>
              <BlueButton
                sx={{ ":hover": { background: "#0063F5" } }}
                onClick={toggleSuccessModal}
              >
                BUY USDT
              </BlueButton>
            </>
          )}
        </Box>
      </SubPagesWrapper>

      {isSuccessModalOpen && (
        <SuccessModal
          onClose={() => setIsSuccessModalOpen(false)}
          TxId={"48isojdj4tr8"}
          successMessage={
            "Deposit Kes. " +
            numberWithCommas(depositAmount) +
            " to your wallet account success."
          }
        />
      )}
    </DefaultLayout>
  );
};

export default Topup;

//button styled component
const CopyButton = styled(Button)(() => ({
  textTransform: "none",
  background: "transparent",
  color: "#6C6C6C",
  fontWeight: "300",
  fontFamily: "Inter",
  border: "none",
  borderRadius: "0px",
  borderLeft: "0.5px solid #DCD9CE",
  height: "24px",

  ":hover": {
    background: "transparent",
  },

  svg: {
    marginLeft: "10px",
    width: "15px",
    height: "16px",
    color: "#C9C9C9",
  },
}));

const ListHeader = styled(Box)(() => ({
  fontSize: "16px",
  fontFamily: "Inter",
  fontWeight: "500",
  marginTop: "20px",
  marginBottom: "10px",
  gap: "30px",
}));
