import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  AccountWrapper,
  WithBackgroundImg,
  CardButton,
  CardTexts,
  FlexColumnItems,
  FlexRowItems,
  SavingsCard,
  TransactionsBox,
} from "@/styles/account-styles";
import { Box, Divider } from "@mui/material";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import SuccessModal from "@/components/modals/SuccessModal";
import ConfirmWithDrawModal from "@/components/modals/confirmWithdrawModal";
import BalanceCard from "@/components/BalanceCard";
import OptOutModal from "@/components/modals/optOutModal";

const AccountCreated = () => {
  const [hideSavings, setHideSavings] = useState(false);
  const [isConfirmWithdrawModalOpen, setIsConfirmWithdrawModalOpen] =
    useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [withdrawalAmount, setWithdrawalAmount] = useState<string | number>("");
  const [txId, setTxId] = useState<string | number>();
  const [openOptOutModal, setOpenOptOutModal] = useState(false);

  const toggleConfirmWithdrawModal = (newOpen: boolean) => () => {
    setIsConfirmWithdrawModalOpen(newOpen);
  };

  const toggleSuccessModal = ({
    Amount,
    TxId,
  }: {
    Amount: string | number;
    TxId: string | number;
  }) => {
    if (Amount && TxId) {
      setIsConfirmWithdrawModalOpen((prev) => !prev);
      setIsSuccessModalOpen((prev) => !prev);

      setTxId(TxId);
    }
  };

  const handleHideSavings = () => {
    setHideSavings((prev) => !prev);
  };

  const transactions = [
    {
      title: "Topup",
      description: "From:0722000000",
      amount: "+7,500",
      currency: "KES",
    },
  ];

  return (
    <DefaultLayout>
      <AccountWrapper>
        <BalanceCard />

        <TransactionsBox>
          <header>Transactions</header>

          <Box
            sx={{
              overflowY: "auto",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            {transactions.map((transaction, index) => (
              <FlexRowItems className="items-box" key={index}>
                <img src="/Mpesa.png" alt="" />
                <FlexColumnItems>
                  <span className="title">{transaction.title}</span>
                  <span className="desc">{transaction.description}</span>
                </FlexColumnItems>

                <FlexColumnItems>
                  <span className="title">{transaction.amount}</span>
                  <span className="desc currency">{transaction.currency}</span>
                </FlexColumnItems>
              </FlexRowItems>
            ))}
          </Box>

          {/**Divider */}
          <Box sx={{ background: "#D8D8D8", height: "1px", width: "100%" }} />
        </TransactionsBox>

        {isSuccessModalOpen && (
          <SuccessModal
            onClose={() => setIsSuccessModalOpen(false)}
            TxId={txId}
            successMessage={
              "Withdraw Kes. " +
              withdrawalAmount +
              " from your savings account success."
            }
          />
        )}

        <ConfirmWithDrawModal
          onClose={toggleConfirmWithdrawModal(false)}
          onOpen={toggleConfirmWithdrawModal(true)}
          onSuccessfulWithdrawal={() =>
            toggleSuccessModal({ Amount: withdrawalAmount, TxId: 1234 })
          }
          isConfirmWithdrawModalOpen={isConfirmWithdrawModalOpen}
          setIsConfirmWithdrawModalOpen={setIsConfirmWithdrawModalOpen}
          withdrawalAmount={withdrawalAmount}
          setWithdrawalAmount={setWithdrawalAmount}
        />
      </AccountWrapper>
    </DefaultLayout>
  );
};

export default AccountCreated;
