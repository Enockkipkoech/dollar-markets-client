import HandleSelectItems from "@/components/handleSelectItems";
import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { FlexColumnItems } from "@/styles/account-styles";
import {
  BuySellTab,
  BuySellTabsWrapper,
  CheckBoxesContainer,
  PriceTypeContainer,
  StyledCheckBox,
  ValueAddMinusBox,
} from "@/styles/instant-styles";
import { Box, IconButton } from "@mui/material";
import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { BlueButton } from "@/styles/Buttons";
import Ip2pPostAdModal from "@/components/modals/ip2p-postAd-modal";

const PostAd = () => {
  const [tab, setTab] = useState("Buy");
  const [token, setTokens] = useState("");
  const [fixedAmount, setFixedAmount] = useState(12.72);
  const [mpesaChecked, setMpesaChecked] = useState(false);
  const [cardChecked, setCardChecked] = useState(false);
  const [bothChecked, setBothChecked] = useState(false);
  const [IsConfirmationModalOpen, setConfirmationModalOpen] = useState(false);
  //Ip2pPostAdModal

  const toggleConfirmationModal = () => {
    setConfirmationModalOpen((prev) => !prev);
  };

  // Function to handle increment
  const handleIncrement = () => {
    setFixedAmount(fixedAmount + 1);
  };

  // Function to handle decrement
  const handleDecrement = () => {
    setFixedAmount(fixedAmount - 1);
  };

  // Function to handle MPESA checkbox click
  const handleMpesaClick = () => {
    const newMpesaChecked = !mpesaChecked;
    setMpesaChecked(newMpesaChecked);
    setBothChecked(newMpesaChecked && cardChecked);
  };

  // Function to handle Card checkbox click
  const handleCardClick = () => {
    const newCardChecked = !cardChecked;
    setCardChecked(newCardChecked);
    setBothChecked(newCardChecked && mpesaChecked);
  };

  // Function to handle Both checkbox click
  const handleBothClick = () => {
    const newBothChecked = !bothChecked;
    setBothChecked(newBothChecked);
    setMpesaChecked(newBothChecked);
    setCardChecked(newBothChecked);
  };

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
        <BuySellTabsWrapper>
          {["Buy", "Sell"].map((item) => (
            <BuySellTab
              key={item}
              onClick={() => setTab(item)}
              className={tab === item ? "active" : ""}
            >
              {item}
            </BuySellTab>
          ))}
        </BuySellTabsWrapper>
        <PriceTypeContainer>
          <label>Price Type</label>
          <HandleSelectItems
            selectItem={token}
            setSelectItem={setTokens}
            placeholder="Fixed"
            styles={{
              background: "#1E1E24",
              width: "100%",
              maxWidth: "100% !important",
              height: "48px",
              borderRadius: "3px",
              fontFamily: "DM Sans",
              fontSize: "15px",
              fontWeight: "400px",
              color: "#575B66",
            }}
            selectDataItems={["Fixed", ""]}
          />

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: "20px",
            }}
          >
            <FlexColumnItems
              sx={{
                width: "48% !important",
              }}
            >
              <label>Asset</label>
              <HandleSelectItems
                selectItem={token}
                setSelectItem={setTokens}
                placeholder="USDT"
                styles={{
                  background: "#1E1E24",
                  width: "100%",
                  maxWidth: "100% !important",
                  height: "48px",
                  borderRadius: "3px",
                  fontFamily: "DM Sans",
                  fontSize: "15px",
                  fontWeight: "400px",
                  color: "#575B66",
                }}
                selectDataItems={["USDT", ""]}
              />
            </FlexColumnItems>
            <FlexColumnItems
              sx={{
                width: "48% !important",
              }}
            >
              <label>Fiat</label>
              <HandleSelectItems
                selectItem={token}
                setSelectItem={setTokens}
                placeholder="KES"
                styles={{
                  background: "#1E1E24",
                  width: "100%",
                  maxWidth: "100% !important",
                  height: "48px",
                  borderRadius: "3px",
                  fontFamily: "DM Sans",
                  fontSize: "15px",
                  fontWeight: "400px",
                  color: "#575B66",
                }}
                selectDataItems={["KES", ""]}
              />
            </FlexColumnItems>
          </Box>
          <label style={{ marginTop: "20px" }}>Fixed</label>
          <ValueAddMinusBox>
            <IconButton onClick={handleDecrement}>
              <RemoveIcon />
            </IconButton>
            {fixedAmount}
            <IconButton onClick={handleIncrement}>
              <AddIcon />
            </IconButton>
          </ValueAddMinusBox>
          <label>Price: KES 500 - 2000</label>
          <label style={{ margin: "10px 0 0 0" }}>
            Your Price: <span>KES 132.34</span>
          </label>
          <label>
            Highest Price: <span>KES 132.34</span>
          </label>
        </PriceTypeContainer>

        <PriceTypeContainer sx={{ gap: "10px" }}>
          <CheckBoxesContainer onClick={handleMpesaClick}>
            <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <img src="/mpesa.png" alt="" />
              MPESA
            </Box>
            <span>Recommended {">"}</span>
            <StyledCheckBox checked={mpesaChecked} />
          </CheckBoxesContainer>
          <CheckBoxesContainer onClick={handleCardClick}>
            <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <img src="/card.svg" alt="" />
              <span>Pay With Card</span>
            </Box>
            <StyledCheckBox checked={cardChecked} />
          </CheckBoxesContainer>
          <CheckBoxesContainer onClick={handleBothClick}>
            <span>Both</span>
            <StyledCheckBox checked={bothChecked} />
          </CheckBoxesContainer>
          <BlueButton onClick={toggleConfirmationModal}>Continue</BlueButton>
        </PriceTypeContainer>

        {IsConfirmationModalOpen && (
          <Ip2pPostAdModal onClose={toggleConfirmationModal} />
        )}
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default PostAd;
