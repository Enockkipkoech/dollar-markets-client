import DefaultLayout from '@/components/layouts'
import { CardContainer, ItemsRow, ItemsColumn } from '@/styles/instant-styles'
import { Box, Grid, styled } from '@mui/material'
import React, { useState } from 'react'
import Image, { StaticImageData } from 'next/image'
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import Deposit from "../../../public/explorer/deposit.svg";
import Withdraw from "../../../public/explorer/widthraw.svg";
import Transfer from "../../../public/explorer/transfer.svg";
import History from "../../../public/explorer/history.svg";
import { BlackTypo, GreyTypo } from '@/styles/Typos'
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight'

function walletminified() {
    const KeyboardArrowRightIcon = styled(KeyboardArrowRight)
    interface ExploreProps {
        title: string;
        icon: StaticImageData;
      }
    const [hideAmounts, setHideAmounts] = useState(false);
    const handleToggleAmountVisibility = () => {
        setHideAmounts(!hideAmounts);
      };
    const transactions = [
        {
          title: "Total Balance",
          amountKsh: "Ksh 87, 092.65",
          amount$: "$ 52,325",
          change: "KES 624(+0.23%) Today"
        }
      ];
      const Menu: ExploreProps[] = [
        {
          title: "deposit",
          icon: Deposit
        },
        {
          title: "withdraw",
          icon: Withdraw
        },
        {
          title: "transfer",
          icon: Transfer
        },
        {
          title: "history",
          icon: History
        }
      ];
  return (
    <>
        <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "2%", minHeight: "100vh" }}>
        <CardContainer>
          <ItemsRow>
            {transactions.map((transaction, index) => (
              <ItemsColumn key={index}>
                <ItemsRow sx={{ gap: "10px" }}>
                  <span className="title">{transaction.title}</span>
                  {hideAmounts ? (
                    <RemoveRedEyeOutlinedIcon
                      fontSize="small"
                      sx={{ color: "#828282", cursor: "pointer" }}
                      onClick={handleToggleAmountVisibility}
                    />
                  ) : (
                    <VisibilityOffIcon
                      fontSize="small"
                      sx={{ color: "#828282", cursor: "pointer" }}
                      onClick={handleToggleAmountVisibility}
                    />
                  )}
                </ItemsRow>
                <span className="balance">
                  {hideAmounts ? "*******" : transaction.amountKsh}
                </span>
                <span className="currency">
                  {hideAmounts ? "*****" : transaction.amount$}
                </span>
                <span className="title">
                  {hideAmounts ? "******" : transaction.change}
                </span>
              </ItemsColumn>
            ))}
            {/* graph */}
            <Image src="/explorer/graph.svg" width={74} height={41} alt="" />
          </ItemsRow>
        </CardContainer>
        <Grid container sx={{ marginTop: "20px" }}>
          {Menu.map((item, index) => (
            <Grid item xs={3} key={index}>
              {/* button */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#FFFFFF",
                  height: "72px",
                  borderRadius: "5px",
                  boxShadow: "#ffff",
                  width: "95%",
                  margin: "auto",
                  gap: "5px",
                  cursor: "pointer"
                }}
              >
                <Image src={item.icon} width={32} height={32} alt="" />
                <Box
                  sx={{
                    color: "#6C757D",
                    fontFamily: "Roboto",
                    fontWeight: "400",
                    fontSize: "12px"
                  }}
                >
                  {item.title}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            p: "18px 10px  18px  10px",
            background: "#fff",
            mt: "7%",
            display: "flex",
            borderRadius: "12px",
            boxShadow: "rgba(0, 0, 0, 0.075)",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            {" "}
            <Box>
              {" "}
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
        </Box>
        </DefaultLayout>
    </>
  )
}

export default walletminified