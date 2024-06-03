import BalanceCard from "@/components/BalanceCard";
import ConfirmWithDrawModal from "@/components/modals/confirmWithdrawModal";
import { Box } from "@mui/material";
import React, { useState } from "react";

function withdraw() {
  const [isOpenSavingAccModal, setIsOpenSavingAccModal] = useState(false);
  const [isOpenSuccessModal, setIsOpenSuccessModal] = useState(false);

  const toggleSavingAccModal = (newOpen: boolean) => () => {
    setIsOpenSavingAccModal(newOpen);
  };
  return (
    <>
      <Box sx={{width:"100%", margin:"auto", textAlign:"center", display:"flex", alignItems:"center", justifyContent:"space-around", mt:4}}>
        <BalanceCard />
      </Box>
    </>
  );
}

export default withdraw;
