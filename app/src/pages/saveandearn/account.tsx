import BalanceCard from "@/components/BalanceCard";
import DefaultLayout from "@/components/layouts";
import SavingsAccModal from "@/components/modals/savingsAccModal";
import SuccessModal from "@/components/modals/SuccessModal";
import { Box, Button } from "@mui/material";
import React, { useState } from "react";

function account() {
  const [isOpenSavingAccModal, setIsOpenSavingAccModal] = useState(false);
  const [isOpenSuccessModal, setIsOpenSuccessModal] = useState(false);

  const toggleSavingAccModal = (newOpen: boolean) => () => {
    setIsOpenSavingAccModal(newOpen);
  };

  return (
    <>
      <DefaultLayout>
        <Box>
          <Box
            sx={{
              margin: "auto",
              textAlign: "center",
              display: "flex",
              width: "100vw",
              justifyContent: "center",
              mt: 3,
            }}
          >
            <BalanceCard />
          </Box>
          <Button
            sx={{
              mt: "20px",
              textTransform: "none",
              backgroundColor: "#0063F5",
              color: "#fff",
              position: "relative",
              left: "50%",
              transform: "translateX(-50%)",
              ":hover": {
                background: "#0063F5",
              },
            }}
            onClick={toggleSavingAccModal(true)}
          >
            Create savings account
          </Button>

          <SavingsAccModal
            isOpenSavingAccModal={isOpenSavingAccModal}
            onClose={toggleSavingAccModal(false)}
            onOpen={toggleSavingAccModal(true)}
            onSucess={() => {
              setIsOpenSuccessModal(true);
              setIsOpenSavingAccModal(false);
            }}
          />
          {isOpenSuccessModal && (
            <SuccessModal
              onClose={() => setIsOpenSuccessModal(false)}
              successMessage="Savings account successfully created."
            />
          )}
        </Box>
      </DefaultLayout>
    </>
  );
}

export default account;
