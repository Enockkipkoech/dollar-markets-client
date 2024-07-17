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
import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { BlueButton } from "@/styles/Buttons";
import Ip2pPostAdModal from "@/components/modals/ip2p-postAd-modal";
import { useMutation, useQuery } from "@apollo/client";
import {
  CREATE_AD_MUTATION,
  GET_COINS,
  GET_FIAT_DATA,
  PAYMENT_METHODS_QUERY,
} from "@/queries/ip2p";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

const PostAd = () => {
  const [tab, setTab] = useState("Buy");
  const [asset, setAsset] = useState("");
  const [fiat, setFiat] = useState("");
  const [mpesaChecked, setMpesaChecked] = useState(false);
  const [cardChecked, setCardChecked] = useState(false);
  const [bothChecked, setBothChecked] = useState(false);
  const [IsConfirmationModalOpen, setConfirmationModalOpen] = useState(false);

  const [coinId, setCoinId] = useState("");
  const [fiatId, setFiatId] = useState("");

  const [limit, setLimit] = useState<number>(0);
  const [available, setAvailable] = useState<number>(0);
  const [rate, setRate] = useState<number>(0);

  // Example payment method IDs
  const [MPESA_ID, setMPESA_ID] = useState("");
  const [CARD_ID, setCARD_ID] = useState("");

  //get cookies
  const cookieToken = Cookies.get("token");
  const decoded: any = cookieToken ? jwtDecode(cookieToken) : null;
  const advertiserId = decoded ? decoded.id : null;

  //GET_FIAT_DATA
  const { data: fiatData, refetch: refetchFiatData } = useQuery(GET_FIAT_DATA);
  const { data: Coins, refetch: refetchCoins } = useQuery(GET_COINS);
  const { data: paymentData, refetch: refetchPaymentMethods } = useQuery(
    PAYMENT_METHODS_QUERY
  );

  const getFiatIdAndCoinId = () => {
    const fiatById = fiatData?.fiats.find(
      (item: { symbol: string }) => item.symbol === fiat
    );
    const coinbyId = Coins?.coins.find(
      (item: { symbol: string }) => item.symbol === asset
    );

    // setFiatId(fiatById?.id);
    // setCoinId(coinbyId?.id);
    return { fiatId: fiatById?.id, coinId: coinbyId?.id };
  };
  getFiatIdAndCoinId()

  // console.log(getFiatIdAndCoinId().fiatId, Coins);

  //Ip2pPostAdModal
  const toggleConfirmationModal = () => {
    setConfirmationModalOpen((prev) => !prev);
  };

  // Function to handle MPESA checkbox click
  const handleMpesaClick = () => {
    const newMpesaChecked = !mpesaChecked;
    setMpesaChecked(newMpesaChecked);
    setBothChecked(newMpesaChecked && cardChecked);
    //get mpesa_id payment method by M-PESA
    const Mpesa = paymentData?.paymentMethods.find(
      (item: { name: string }) => item.name === "M-PESA"
    );
    setMPESA_ID(Mpesa.id);
  };

  // Function to handle Card checkbox click
  const handleCardClick = () => {
    const newCardChecked = !cardChecked;
    setCardChecked(newCardChecked);
    setBothChecked(newCardChecked && mpesaChecked);
    //get card_id payment method by Card
    const Card = paymentData?.paymentMethods.find(
      (item: { name: string }) => item.name === "Card"
    );
    setCARD_ID(Card.id);
    console.log(Card.id);
  };

  // Function to handle Both checkbox click
  const handleBothClick = () => {
    const newBothChecked = !bothChecked;
    setBothChecked(newBothChecked);
    setMpesaChecked(newBothChecked);
    setCardChecked(newBothChecked);
  };

  //get single ad
  const [createAd, {}] = useMutation(CREATE_AD_MUTATION);

  // Define the type for payment method
  type PaymentMethod = {
    id: string;
  };

  const handleCreateAd = async () => {
    try {
      // Check if Asset and Fiat are selected
      if (!asset && !fiat) {
        toast.error("Please select Asset and Fiat Currency");
        return;
      } else if (!asset) {
        toast.error("Please select Asset");
        return;
      } else if (!fiat) {
        toast.error("Please select Fiat Currency");
        return;
      }

      // Check if all fields are filled
      if (!rate || !limit || !available) {
        toast.error("Please fill all fields");
        return;
      }

      // Check if at least one payment method is selected
      if (!mpesaChecked && !cardChecked) {
        toast.error("Please select a payment method");
        return;
      }

      // Prepare payment methods
      const paymentMethods: PaymentMethod[] = [];
      if (mpesaChecked) {
        paymentMethods.push({ id: MPESA_ID });
      }
      if (cardChecked) {
        paymentMethods.push({ id: CARD_ID });
      }

      // Prepare data for the API call
      const data = {
        advertiserId,
        available,
        coinId: getFiatIdAndCoinId().coinId,
        duration: 15,
        fiatId: getFiatIdAndCoinId().fiatId,
        limit,
        paymentMethods: {
          connect: paymentMethods,
        },
        price: rate,
        side: tab,
      };

      // Make the API call
      const res = await createAd({
        variables: {
          data,
        },
      });
      console.log(res);
    } catch (error) {
      console.error(error);
    }
  };

  //refetch after every 1 minute
  useEffect(() => {
    const interval = setInterval(() => {
      refetchPaymentMethods();
      refetchCoins();
      refetchFiatData();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchPaymentMethods, refetchCoins, refetchFiatData]);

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
                selectItem={asset}
                setSelectItem={setAsset}
                placeholder="Select Asset"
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
                selectDataItems={["USDT"]}
              />
            </FlexColumnItems>
            <FlexColumnItems
              sx={{
                width: "48% !important",
              }}
            >
              <label>Fiat</label>
              <HandleSelectItems
                selectItem={fiat}
                setSelectItem={setFiat}
                placeholder="Fiat Currency"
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
                selectDataItems={["KES"]}
              />
            </FlexColumnItems>
          </Box>
          <label style={{ marginTop: "20px" }}>Rate</label>
          <ValueAddMinusBox>
            <IconButton
              onClick={() => {
                if (rate > 0) {
                  setRate(rate - 1);
                }
              }}
            >
              <RemoveIcon />
            </IconButton>
            <input
              onWheel={(e: any) => e.target.blur()}
              type="number"
              placeholder="0.0"
              value={rate}
              onChange={(e: any) => setRate(Number(e.target.value))}
              min={0}
            />
            <IconButton
              onClick={() => {
                setRate(rate + 1);
              }}
            >
              <AddIcon />
            </IconButton>
          </ValueAddMinusBox>
          <label style={{ marginTop: "20px" }}>Limit</label>
          <ValueAddMinusBox>
            <IconButton
              onClick={() => {
                if (limit > 0) {
                  setLimit(limit - 1);
                }
              }}
            >
              <RemoveIcon />
            </IconButton>
            <input
              onWheel={(e: any) => e.target.blur()}
              type="number"
              placeholder="0.0"
              value={limit}
              onChange={(e: any) => setLimit(Number(e.target.value))}
              min={0}
            />
            <IconButton
              onClick={() => {
                setLimit(limit + 1);
              }}
            >
              <AddIcon />
            </IconButton>
          </ValueAddMinusBox>
          <label style={{ marginTop: "20px" }}>Available</label>
          <ValueAddMinusBox>
            <IconButton
              onClick={() => {
                if (available > 0) {
                  setAvailable(available - 1);
                }
              }}
            >
              <RemoveIcon />
            </IconButton>
            <input
              placeholder="0.0"
              onWheel={(e: any) => e.target.blur()}
              type="number"
              value={available}
              onChange={(e: any) => setAvailable(Number(e.target.value))}
              min={0}
            />
            <IconButton
              onClick={() => {
                setAvailable(available + 1);
              }}
            >
              <AddIcon />
            </IconButton>
          </ValueAddMinusBox>

          {/* <label>Price: KES 500 - 2000</label> */}
          {/* <label style={{ margin: "10px 0 0 0" }}>
            Your Price: <span>KES 132.34</span>
          </label> */}
          {/* <label>
            Highest Price: <span>KES 132.34</span>
          </label> */}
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
          <BlueButton
            onClick={() => {
              toggleConfirmationModal();
              handleCreateAd();
            }}
          >
            Continue
          </BlueButton>
        </PriceTypeContainer>

        {IsConfirmationModalOpen && (
          <Ip2pPostAdModal onClose={toggleConfirmationModal} />
        )}
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default PostAd;
