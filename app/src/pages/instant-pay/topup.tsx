import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  Typography,
  styled,
  useTheme,
} from "@mui/material";
import DefaultLayout from "@/components/layouts";
import InputLabel from "@mui/material/InputLabel";
import { FieldBoxWithAButton, SubPagesWrapper } from "@/styles/common-styles";
import { FlexColumnItems } from "@/styles/account-styles";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import { BlueButton } from "@/styles/Buttons";
import SuccessModal from "@/components/modals/SuccessModal";
import SelectPaymentMethodModal, {
  PaymentMethodProps,
} from "@/components/modals/selectPaymentMethodsModal";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "@apollo/client";
import {
  CREATE_TRANSACTION_MUTATION,
  GET_SINGLE_AD,
  GET_TRANSACTION,
} from "@/queries/ip2p";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import OrderCreatedModal, { orderDataProps } from "./buyOrderCreated";
import { isAddress } from "ethers";
import OtpModal from "@/components/modals/otpModal";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useAuth } from "@/context/AuthProvider";
import withAuth from "@/wraps/withAuth";
import { AdsClick } from "@mui/icons-material";

const BtnStyles = {
  ":hover": { background: "#0063F5" },
  fontSize: "12px",
};

//input to display numbers with commas
export const numberWithCommas = (x: string) => {
  const parts = x.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return parts.join(".");
};

export const YouWillReceive = ({ usdt }: { usdt: number }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        // width: "95%",
        justifyContent: "space-between",
        marginTop: "10px",

        span: {
          fontSize: "12px",
          fontFamily: "Inter",
          fontWeight: "400",
          color: theme.palette?.primary.main,
        },
      }}
    >
      <span>You&apos;ll receive</span>
      <span>{usdt.toFixed(2)} USDT</span>
    </Box>
  );
};

const Topup = () => {
  const theme = useTheme();
  const router = useRouter();
  const { query } = router;
  const adId = query.adId;

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [payBillNO, setPayBillNO] = useState("8578194");
  const [accountNumber, setAccountNumber] = useState("0712896799");
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [orderCreated, setOrderCreated] = useState(false);
  const [wallet, setWallet] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [paymentMethodId, setPaymentMethodId] = useState<string>("");
  const [orderData, setOrderData] = useState<orderDataProps>({
    advertiserPhoneNumber: "",
    orderId: "",
    advertiser: "",
    advertiserIsActive: false,
    orderAmount: "",
    unitPrice: "",
    quantity: "",
    paymentMethod: "",
    paymentUrl: "",
  });

  const context = useAuth();
  const [otpOpen, setOtpOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");

  const toggleOtpDrawer = (newOpen: boolean) => () => {
    setOtpOpen(newOpen);
  };

  //get cookies
  const token = Cookies.get("token");
  const decoded: any = token ? jwtDecode(token) : null;

  //get single ad
  const { data: SingleAd, refetch: refetchSingleAd } = useQuery(GET_SINGLE_AD, {
    variables: {
      where: {
        id: adId,
      },
    },
  });

  let usdtEquivalent = Number(depositAmount) / Number(SingleAd?.ad?.price);

  //get payment methods
  const paymentMethods: PaymentMethodProps[] = SingleAd?.ad?.paymentMethods;

  //check if payment methods include mpesa
  const hasMpesa = paymentMethods?.some((method) =>
    method.name.toLowerCase().includes("card")
  );

  //create transaction query
  const [createTx, {}] = useMutation(CREATE_TRANSACTION_MUTATION);

  //get transaction data
  const { data: transactionData, refetch: refecthTxData } = useQuery(
    GET_TRANSACTION,
    {
      variables: {
        where: {
          invoiceNumber: invoiceNumber,
        },
      },
    }
  );

  const notifySender =
    transactionData?.transaction?.amount ===
    transactionData?.transaction?.amountReceived;

  const isCompleted = transactionData?.transaction?.status !== "Pending";

  //handle create tx
  const handleCreateTx = async () => {
    try {
      // if (!decoded || !("id" in decoded)) return;
      if (Number(depositAmount) <= 0 || isNaN(Number(depositAmount))) {
        toast.error("Please enter a valid amount");
        return;
      }
      if (!isAddress(wallet)) {
        toast.error("Please enter a valid wallet address");
        return;
      }
      setIsLoading(true);
      //createTx payload data
      const data = {
        adId: adId,
        amount: Number(depositAmount),
        receiverId: decoded?.id,
        paymentMethodId: paymentMethodId,
        receiverAddress: wallet,
      };
      const res = await createTx({
        variables: {
          data,
        },
      });

      if (res.data.createTransaction.success) {
        setInvoiceNumber(res.data.createTransaction.transaction.invoiceNumber);
        setIsLoading(false);
        toast.success(res.data.createTransaction.message.toString(), {
          duration: 5000, //5 second
        });
        setOrderCreated(true);
        setOrderData({
          advertiserPhoneNumber: SingleAd?.ad?.advertiser?.phone,
          orderId: res.data.createTransaction.transaction.invoiceNumber,
          advertiser:
            SingleAd?.ad?.advertiser?.firstName +
            " " +
            SingleAd?.ad?.advertiser?.lastName,
          advertiserIsActive: SingleAd?.ad?.advertiser?.isActive,
          orderAmount: depositAmount,
          unitPrice: SingleAd?.ad?.price,
          quantity: String(Number(depositAmount) / Number(SingleAd?.ad?.price)),
          paymentMethod: selectedPaymentMethod,
          paymentUrl: res.data.createTransaction.transaction.paymentUrl,
        });
      } else {
        setIsLoading(false);
        toast.error("An error occurred. Please try again");
      }
    } catch (error) {
      setIsLoading(false);
      toast.error("An error occurred. Please try again later");
    }
  };

  const toggleSuccessModal = () => {
    setIsSuccessModalOpen((prev) => !prev);
  };

  const toggleSelectModal = () => {
    setIsSelectModalOpen((prev) => !prev);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // const input = e.target.value.replace(/,/g, ""); // Remove commas
    const input = e.target.value;
    setDepositAmount(input);
  };

  const handlePaymentChange = (paymentMethod: any) => {
    setSelectedPaymentMethod(paymentMethod);
    // setPaymentMethodName(paymentMethod.name);
    setIsSelectModalOpen(false);
  };

  const resetForm = () => {
    // if (selectedPaymentMethod.trim() === "") {
    router.push("/instant-pay/ip2p");
    // }
    // setDepositAmount("");
    // setSelectedPaymentMethod("");
    // setIsSelectModalOpen(false);
  };

  const handleCopy = (text: string) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast("copied");
    }
  };

  useEffect(() => {
    if (context) {
      setWallet(context?.user?.pkAddress!);
    }
    const interval = setInterval(() => {
      if (adId) {
        refetchSingleAd();
      }
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchSingleAd, adId]);

  //refetch transaction data
  useEffect(() => {
    if (!isCompleted) {
      const interval = setInterval(() => {
        if (adId) {
          refecthTxData();
        }
      }, 1000 * 5);
      return () => clearInterval(interval);
    }
  }, [transactionData, isCompleted]);

  useEffect(() => {
    if (selectedPaymentMethod) {
      const targetElement = document.getElementById("scroll-target");
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [selectedPaymentMethod]);

  return (
    <DefaultLayout>
      {!orderCreated && (
        <SubPagesWrapper>
          <h2
            style={{
              color: theme.palette.secondary.main,
              marginTop: "30px",
              fontFamily: "Inter",
              fontWeight: "500",
              fontSize: "14px",
            }}
          >
            Topup
          </h2>
          <ArrowBackIcon
            sx={{
              color: theme.palette.secondary.main,
              marginRight: "90%",
              marginTop: "-20px",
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
              height: "200px",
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
              type="number"
              placeholder="0.00"
              value={depositAmount}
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
                  fontFamily: "Montserrat",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#415156",
                }}
              >
                {selectedPaymentMethod === ""
                  ? "Payment Method"
                  : selectedPaymentMethod === "mpesa"
                  ? "MPESA"
                  : "Card"}
              </InputLabel>
            </Box>
            <Box sx={{ display: "flex", marginLeft: "90%" }}>
              <img src="/arrow.svg" alt="mpesa" width="15px" height="15px" />
            </Box>
          </FormControl>

          {isSelectModalOpen && (
            <SelectPaymentMethodModal
              onClose={() => setIsSelectModalOpen(false)}
              handlePaymentChange={handlePaymentChange}
              paymentMethods={paymentMethods}
              setPaymentMethodId={setPaymentMethodId}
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
            <>
              <FieldBoxWithAButton sx={{ mb: "10px", marginTop: "0px" }}>
                <FlexColumnItems sx={{ gap: "5px", width: "100%" }}>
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
                    value={wallet}
                    onChange={(e) => {
                      setWallet(e.target.value);
                    }}
                    style={{
                      fontFamily: "Roboto",
                      fontSize: "12px",
                      fontWeight: "400",
                      color: "#415156",
                    }}
                  />
                </FlexColumnItems>
              </FieldBoxWithAButton>
              <YouWillReceive usdt={usdtEquivalent} />
            </>

            {selectedPaymentMethod && (
              <TermsContainer>
                <TermsHeader>TERMS</TermsHeader>
                <ul>
                  <li>
                    <b>Review Trade Terms</b> Read the seller&apos;s trade terms
                    carefully. Accept only the payment methods specified in the
                    options provided.
                  </li>
                  <br />
                  <li>
                    <b>No Hidden Fees</b> Extra fees are prohibited. The price
                    listed is final and does not contain any hidden costs.
                  </li>
                  <br />
                  <li>
                    <b>Secure Transactions</b> Always release the cryptocurrency
                    once the buyer&apos;s payment is verified in the
                    seller&apos;s bank account. Beware of fraudsters.
                  </li>
                  <br />
                  <li>
                    <b>Authorized Transactions</b> DollarsApp agents will not
                    perform transactions ahead of time, off the app or through
                    third parties. Beware of scammers.
                  </li>
                  <br />
                  <li>
                    <b>Liability:</b> DollarsApp will not be held responsible
                    for transactions conducted outside its app.
                  </li>
                </ul>
                <TermsHeader>SELLER TRADE TERMS</TermsHeader>
                <ul>
                  <li>{SingleAd?.ad?.terms}</li>
                </ul>
                {decoded?.id ? (
                  <BlueButton
                    sx={{
                      ...BtnStyles,
                      background: theme.palette.secondary.main,
                      color: `${theme.palette.textDisabled.default} !important`,
                      ":disabled": {
                        color: theme.palette.textDisabled.default,
                      },
                      ":hover": {
                        background: theme.palette.secondary.main,
                      },
                    }}
                    onClick={() => handleCreateTx()}
                    disabled={Number(depositAmount) <= 0}
                    id="scroll-target"
                  >
                    {isLoading ? (
                      <CircularProgress
                        sx={{
                          color: theme.palette.textDisabled.default,
                          width: "20px",
                        }}
                      />
                    ) : (
                      "BUY USDT"
                    )}
                  </BlueButton>
                ) : (
                  <BlueButton
                    id="scroll-target"
                    sx={BtnStyles}
                    onClick={toggleOtpDrawer(true)}
                  >
                    Login to proceed
                  </BlueButton>
                )}
              </TermsContainer>
            )}
          </Box>
          <OtpModal
            isOtpModalOpen={otpOpen}
            onClose={toggleOtpDrawer(false)}
            onOpen={toggleOtpDrawer(true)}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            OtpValue={OtpValue}
            setOtpValue={setOtpValue}
            ButtonTitle="Continue"
          />
        </SubPagesWrapper>
      )}
      {orderCreated && (
        <OrderCreatedModal
          onClose={() => setOrderCreated(false)}
          orderData={orderData}
          notifySender={notifySender}
        />
      )}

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

export default withAuth(Topup);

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

const TermsHeader = styled(Typography)(({ theme }) => ({
  fontFamily: "Inter",
  fontWeight: "400",
  marginTop: "25px",
  marginBottom: "10px",
  fontSize: "12px",
  color: theme.palette?.text.primary,
}));

const TermsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  paddingBottom: "40px",
  b: {
    display: "inline-block",
    width: "100%",
  },
  ul: {
    listStyleType: "none",
    paddingLeft: 0,
    fontFamily: "Inter",
    fontWeight: "300",
    fontSize: "12px",
    color: theme.palette?.text.primary,
    lineHeight: "16px",
    letterSpacing: "0.5px",
    listStylePosition: "inside",
  },
}));
