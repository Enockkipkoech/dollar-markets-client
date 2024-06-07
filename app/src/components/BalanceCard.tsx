import {
  SavingsCard,
  WithBackgroundImg,
  FlexRowItems,
  CardTexts,
  CardButton,
  FlexColumnItems,
} from "@/styles/account-styles";
import React, { useState } from "react";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import ConfirmWithDrawModal from "@/components/modals/confirmWithdrawModal";
import OptOutModal from "./modals/optOutModal";
import SuccessModal from "./modals/SuccessModal";

function BalanceCard() {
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

  const toggleOptOutModal = () => {
    setOpenOptOutModal((prev) => !prev);
  };

  const handleHideSavings = () => {
    setHideSavings((prev) => !prev);
  };
  return (
    <>
      <SavingsCard>
        <WithBackgroundImg>
          <FlexRowItems sx={{ justifyContent: "space-between" }}>
            <CardTexts>
              <span className="smallText">Savings</span>
              <FlexRowItems sx={{ gap: "10px", alignItems: "center" }}>
                <span className="bigText">KES.7,630.0</span>
                <RemoveRedEyeOutlinedIcon
                  fontSize="small"
                  sx={{ color: "#000", cursor: "pointer" }}
                />
              </FlexRowItems>
            </CardTexts>

            <CardTexts>
              <span className="smallText">Savings</span>
              <FlexRowItems sx={{ gap: "10px" }}>
                <span className="bigText">KES.7,630.0</span>
              </FlexRowItems>
            </CardTexts>
          </FlexRowItems>
          <FlexRowItems sx={{ justifyContent: "space-between" }}>
            <FlexRowItems sx={{ gap: "8px" }}>
              <CardButton onClick={toggleConfirmWithdrawModal(true)}>
                <FlexColumnItems sx={{ alignItems: "center" }}>
                  <img src="/WithdrawIcon.svg" alt="-" />
                  <span>Withdraw</span>
                </FlexColumnItems>
              </CardButton>
              <CardButton onClick={toggleOptOutModal}>
                <FlexColumnItems sx={{ alignItems: "center" }}>
                  <img src="/Optouticon.svg" alt="-" />
                  <span>Opt out</span>
                </FlexColumnItems>
              </CardButton>
            </FlexRowItems>
            <img src="/Coins.svg" alt="" />
          </FlexRowItems>
        </WithBackgroundImg>
      </SavingsCard>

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

      {openOptOutModal && (
        <OptOutModal
          onClose={() => setOpenOptOutModal(false)}
          //TODO: dynamically replace John Doe to the current trader
          optOutMessage="We are sad to see you leave save and earn..."
        />
      )}
    </>
  );
}

export default BalanceCard;
