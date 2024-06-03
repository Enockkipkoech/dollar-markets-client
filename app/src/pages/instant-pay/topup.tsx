import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  Typography,
  styled,
} from "@mui/material";
import DefaultLayout from "@/components/layouts";
import InputLabel from "@mui/material/InputLabel";
import { FieldBoxWithAButton, SubPagesWrapper } from "@/styles/common-styles";
import { FlexColumnItems } from "@/styles/account-styles";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import { BlueButton } from "@/styles/Buttons";
import SuccessModal from "@/components/modals/successModal";
import SelectPaymentMethodModalProps, {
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
import OrderCreatedModal, { orderDataProps } from "./orderCreated";
import { isAddress } from "ethers";

//input to display numbers with commas
export const numberWithCommas = (x: string) => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const YouWillReceive = ({ usdt }: { usdt: number }) => {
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
          color: "#000000",
        },
      }}
    >
      <span>You&apos;ll receive</span>
      <span>{usdt.toFixed(2)} USDT</span>
    </Box>
  );
};

const Topup = () => {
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

  //get cookies
  const token = Cookies.get("token");
  const decoded = token ? jwtDecode(token) : null;
  console.log("decoded", decoded);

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
    method.name.toLowerCase().includes("m-pesa")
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
  console.log("transactionData", transactionData);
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
        receiverId: "2daa0f63-5fbd-4560-a655-f5bcb277f375", //decode.id,
        paymentMethodId: paymentMethodId,
        receiverAddress: wallet,
        // coinId: SingleAd?.ad?.coinId,
        // senderId: SingleAd?.ad?.advertiser?.id,
        // fiatId: SingleAd?.ad?.fiatId,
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
          paymentMethod: hasMpesa ? "Mpesa" : "Card",
          paymentUrl: res.data.createTransaction.transaction.paymentUrl,
        });
      } else {
        setIsLoading(false);
        toast.error("An error occurred. Please try again");
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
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
    setIsSelectModalOpen(false);
    console.log;
  };

  const resetForm = () => {
    if (selectedPaymentMethod.trim() === "") {
      router.push("/instant-pay/ip2p");
    }
    // setDepositAmount("");
    setSelectedPaymentMethod("");
    setIsSelectModalOpen(false);
  };

  const handleCopy = (text: string) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast("copied");
    }
  };

  useEffect(() => {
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

  return (
    <DefaultLayout>
      {!orderCreated && (
        <SubPagesWrapper>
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
            <SelectPaymentMethodModalProps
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
            {selectedPaymentMethod === "mpesa" && (
              <>
                {/* <FieldBoxWithAButton>
                  <FlexColumnItems sx={{ gap: "5px" }}>
                    <h1>Paybill Number</h1>
                    <input
                      type="text"
                      placeholder="857 81 94"
                      value={payBillNO}
                      disabled
                    />
                  </FlexColumnItems>
                  <CopyButton onClick={() => handleCopy(payBillNO)}>
                    Copy
                    <ContentCopyOutlinedIcon />
                  </CopyButton>
                </FieldBoxWithAButton>
                <FieldBoxWithAButton sx={{ mt: "30px" }}>
                  <FlexColumnItems sx={{ gap: "5px" }}>
                    <h1>Account Number</h1>
                    <input
                      type="text"
                      placeholder="0712896799"
                      value={accountNumber}
                      disabled
                    />
                  </FlexColumnItems>

                  <CopyButton onClick={() => handleCopy(accountNumber)}>
                    Copy
                    <ContentCopyOutlinedIcon />
                  </CopyButton>
                </FieldBoxWithAButton> */}
                <YouWillReceive usdt={usdtEquivalent} />
              </>
            )}
            {selectedPaymentMethod === "card" && (
              <>
                {/* <FieldBoxWithAButton>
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
                </Box> */}
                <YouWillReceive usdt={usdtEquivalent} />
              </>
            )}

            {!selectedPaymentMethod && (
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
                      onChange={(e) => setWallet(e.target.value)}
                      style={{
                        fontFamily: "Roboto",
                        fontSize: "12px",
                        fontWeight: "400",
                        color: "#415156",
                      }}
                    />
                  </FlexColumnItems>
                  {/* <CopyButton>
                  Copy
                  <ContentCopyOutlinedIcon />
                </CopyButton> */}
                </FieldBoxWithAButton>
                <YouWillReceive usdt={usdtEquivalent} />
              </>
            )}

            {selectedPaymentMethod && (
              <TermsContainer>
                <TermsHeader>TERMS</TermsHeader>
                <ul>
                  <li>{SingleAd?.ad?.terms}</li>
                </ul>
                <BlueButton
                  sx={{ ":hover": { background: "#0063F5" }, fontSize: "12px" }}
                  onClick={handleCreateTx}
                >
                  {isLoading ? (
                    <CircularProgress sx={{ color: "#fff", width: "20px" }} />
                  ) : (
                    "BUY USDT"
                  )}
                </BlueButton>
              </TermsContainer>
            )}
          </Box>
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

const TermsHeader = styled(Typography)(() => ({
  fontFamily: "Inter",
  fontWeight: "400",
  marginTop: "25px",
  marginBottom: "10px",
  fontSize: "12px",
  color: "#000000",
}));

const TermsContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  ul: {
    fontFamily: "Inter",
    fontWeight: "300",
    fontSize: "12px",
    color: "#000000",
    lineHeight: "16px",
    letterSpacing: "0.5px",
    listStylePosition: "inside",
  },
}));
