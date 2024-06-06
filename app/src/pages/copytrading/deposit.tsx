import React, { useState } from "react";
import Image from "next/image";
import { Box, Button, styled } from "@mui/material";
import DefaultLayout from "@/components/layouts";
import { BlackTypo, GreyTypo } from "@/styles/Typos";
import { FieldBoxWithAButton, SubPagesWrapper } from "@/styles/common-styles";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FlexColumnItems } from "@/styles/account-styles";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import { BlueButton } from "@/styles/Buttons";
import SuccessModal from "@/components/modals/successModal";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";

//input to display numbers with commas
export const numberWithCommas = (x: string) => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const Deposit = () => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const [depositAmount, setDepositAmount] = useState("");

  const toggleSuccessModal = () => {
    setIsSuccessModalOpen((prev) => !prev);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.replace(/,/g, ""); // Remove commas
    setDepositAmount(numberWithCommas(input));
  };

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
        <SubPagesWrapper>
          <Box
            sx={{
              p: "18px 10px  18px  10px",
              background: "#fff",
              mt: "10px",
              display: "flex",
              borderRadius: "12px",
              justifyContent: "space-between",
              width: "100%",
              boxShadow: "0px 2px 4px 0px #00000013",
            }}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Box>
                <Image src="/mpesa.png" width={53} height={21} alt="" />
              </Box>
              <BlackTypo>Deposit from M-Pesa</BlackTypo>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {" "}
              <GreyTypo>Recommended</GreyTypo>
              <KeyboardArrowRightIcon
                sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
              />
            </Box>
          </Box>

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
                fontSize: "6px",
                fontWeight: "400",
              },
            }}
          >
            <input
              type="text"
              placeholder="Enter Amount"
              value={numberWithCommas(depositAmount)}
              onChange={(e) => handleInputChange(e)}
            />
            <label>Amount(Kes)</label>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              mt: "30px",
            }}
          >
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
            <BlueButton
              sx={{ ":hover": { background: "#0063F5" } }}
              onClick={toggleSuccessModal}
            >
              Complete Transaction
            </BlueButton>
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
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Deposit;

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
