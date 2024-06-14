import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import OptOutModal from "@/components/modals/optOutModal";
import { useAuth } from "@/context/AuthProvider";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { RedButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  Drawdown,
  DrawdropTitle,
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import { useQuery } from "@apollo/client";
import { Box, Divider } from "@mui/material";
import { useRouter } from "next/router";
import React, { useState } from "react";

const ReceiptTrade = () => {
  const [openOptOutModal, setOpenOptOutModal] = useState(false);
  const { user } = useAuth();

  const router = useRouter();
  const { trader, amount, selectedItem, selectLeverage, selectLock } =
    router.query;
  const traderData = trader ? JSON.parse(trader as string) : null;

  // console.log(
  //   "traderData:",
  //   traderData,
  //   "amount:",
  //   amount,
  //   "selectedItem:",
  //   selectedItem,
  //   "selectLeverage:",
  //   selectLeverage,
  //   "selectLock:",
  //   selectLock
  // );

  const toggleOptOutModal = () => {
    setOpenOptOutModal((prev) => !prev);
  };

  const {
    loading: walletLoading,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY);

  // console.log("wallet", wallet);

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <AuthRequireWrapper>
        <OurProTradersWrapper
          sx={{
            padding: "10px 25x",
            position: "relative",
          }}
        >
          <ProTraderCard>
            <Box
              className="trader"
              sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
            >
              <FlexRowItems>
                <img src={user?.photo || traderData.profileImage} alt="" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <FlexRowItems>
                    <Box
                      className="name"
                      sx={{
                        fontWeight: "500",
                        fontSize: "15px",
                        fontFamily: "Montserrat",
                        color: "#393939",
                      }}
                    >
                      {user ? user?.username : "Anonymous User"}
                    </Box>
                  </FlexRowItems>
                  <Box
                    className="followers"
                    sx={{
                      fontWeight: "700",
                      fontSize: "12px",
                      fontFamily: "Montserrat",
                      color: "#0063F5",
                    }}
                  >
                    AMT: {traderData?.aum}
                  </Box>
                </FlexColumnItems>
              </FlexRowItems>

              <FlexRowItems
                sx={{ alignItems: "center", gap: "10px", marginTop: "18px" }}
              >
                <Box
                  className="followers"
                  sx={{
                    color: "#6C6C6C",
                    fontWeight: 400,
                    fontSize: "9px",
                    fontFamily: "Inter",
                  }}
                >
                This Week's PNL
                </Box>
                <div
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  <span className="green_text">$ 35</span>
                </div>
              </FlexRowItems>
            </Box>
            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px",
              }}
            >
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  style={{
                    fontSize: "9px",
                    color: "#6C6C6C",
                    fontFamily: "Montserrat",
                  }}
                >
                  Following
                </span>
                <span className="blue_text">{traderData?.followers}</span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  style={{
                    fontSize: "9px",
                    color: "#6C6C6C",
                    fontFamily: "Montserrat",
                  }}
                >
                  Trading Days
                </span>
                <span className="blue_text" style={{ textAlign: "center" }}>
                  36
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px" }}>
                <Drawdown>
                  <DrawdropTitle>
                    Max Drawdown{" "}
                    <span
                      style={{
                        textAlign: "center",
                        backgroundColor: "#F0F0F0",
                        borderRadius: "4px",
                        padding: "2px 4px 2px 4px",
                        marginLeft: "3px",
                        color: "#FC5656",
                      }}
                    >
                      30 days
                    </span>
                  </DrawdropTitle>
                  <Box
                    sx={{
                      display: "flex",
                      textAlign: "flex-end",
                      justifyContent: "flex-end",
                      borderRadius: "4px",
                      color: "#FC5656",
                      fontSize: "9px",
                    }}
                  >
                    {/* {traderData?.maxDrawdown30days} */}
                    178 USD
                  </Box>
                </Drawdown>
              </FlexColumnItems>
            </FlexRowItems>
          </ProTraderCard>

          <TraderSinglePermance>
            <Box className="Perfomance">
              <h1>Perfomance</h1>
              <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />

              <FlexRowItems
                sx={{ justifyContent: "space-between", mt: "20px" }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <Box
                    sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                  >
                    <span
                      className="green_text"
                      style={{
                        fontWeight: "500",
                        fontSize: "9px",
                      }}
                    >
                      1
                    </span>
                    <span
                      className="green_text"
                      style={{
                        background: "#D7F1E2",
                        color: "#585858",
                        padding: "2px",
                        fontSize: "9px",
                      }}
                    >
                      UNI/USDT
                    </span>
                  </Box>
                  <span
                    className="gray-tag-box"
                    style={{ fontSize: "9px", color: "#585858" }}
                  >
                    Active Traders
                  </span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                  <span
                    style={{
                      fontWeight: "500",
                      fontSize: "12px",
                      color: "#16930C",
                    }}
                  >
                    37 USD
                  </span>
                  <span
                    className="gray-tag-box"
                    style={{ fontSize: "9px", color: "#585858" }}
                  >
                Unrealized PNL
                  </span>
                </FlexColumnItems>
              </FlexRowItems>

              <FlexRowItems
                sx={{ justifyContent: "space-between", mt: "20px" }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span
                    style={{
                      fontWeight: "500",
                      fontSize: "12px",
                      color: "#252525",
                    }}
                  >
                    {amount}
                  </span>
                  <span
                    className="gray-tag-box"
                    style={{ fontSize: "9px", color: "#585858" }}
                  >
                    Amount Utilized
                  </span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                  <span
                    style={{
                      fontWeight: "500",
                      fontSize: "12px",
                      color: "#252525",
                    }}
                  >
                    2000 USD
                  </span>
                  <span
                    className="gray-tag-box"
                    style={{ fontSize: "9px", color: "#585858" }}
                  >
                    Amount Available
                  </span>
                </FlexColumnItems>
              </FlexRowItems>
            </Box>
          </TraderSinglePermance>
          <RedButton
            sx={{
              position: "fixed",
              bottom: "calc(57px + 10px)",
              width: "90%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
            onClick={toggleOptOutModal}
          >
            Opt Out
          </RedButton>

          {openOptOutModal && (
            <OptOutModal
              onClose={() => setOpenOptOutModal(false)}
              optOutMessage="You are initiating to cancel copy trading from John Doe."
            />
          )}
        </OurProTradersWrapper>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default ReceiptTrade;
