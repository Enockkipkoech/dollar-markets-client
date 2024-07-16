import {
  ShillerTable,
  ShillerTableContent,
  TableTitle,
} from "@/styles/CopyTrading/Shillers-styles";
import {
  IP2PContainer,
  IP2PWrapper,
  StatusBtn,
} from "@/styles/ip2p/ip2p-styles";
import {
  Box,
  Button,
  Checkbox,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import Image from "next/image";
import React, { Fragment, useEffect, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import {
  ADVERTSIMENTS__QUERY,
  CREATE_AD_MUTATION,
  UPDATE_AD_MUTATION,
} from "@/queries/ip2p";
import { format } from "date-fns";

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return format(date, "MMMM d, yyyy, h:mm a");
};

const IP2P = () => {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const handleSelectRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const getStatusStyles = (status: string) => {
    let color = "#6C7293";
    let borderColor = "#6C7293";

    switch (status) {
      case "Approved":
        color = "#00D25B";
        borderColor = "#00D25B";
        break;
      case "Pending":
        color = "#FFAB00";
        borderColor = "#FFAB00";
        break;
      case "Rejected":
        color = "#FC424A";
        borderColor = "#FC424A";
        break;
    }

    return { color, borderColor };
  };

  const {
    data: Ads,
    refetch: refetchAds,
    loading: isLoading,
  } = useQuery(ADVERTSIMENTS__QUERY);

  const [updateAd, {}] = useMutation(UPDATE_AD_MUTATION);

  const handleUpdateAd = async (index: number) => {
    try {
      const singleAd = Ads.ads[index];

      const dynamicData = {
        where: {
          id: singleAd.id,
        },
        data: {
          paymentMethods: {
            connect: singleAd.paymentMethods?.map((paymentMethod: any) => ({
              id: paymentMethod.id,
            })),
          },
          isApproved: !singleAd.isApproved,
        },
      };

      // Converting the dynamic data to a string
      const dataString = JSON.stringify(dynamicData);

      // Parse it back to ensure it's correctly formatted
      const parsedData = JSON.parse(dataString);

      //API call with the parsed data
      const res = await updateAd({
        variables: parsedData,
      });

      console.log("res", res);
    } catch (error) {
      console.error(error);
    }
  };

  //refetch after every 1 minute
  useEffect(() => {
    const interval = setInterval(() => {
      refetchAds();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchAds]);

  return (
    <IP2PContainer>
      <IP2PWrapper>
        <ShillerTable>
          <ShillerTableContent>
            <TableTitle>Order Status</TableTitle>
          </ShillerTableContent>
          <Box
            sx={{
              width: "100%",
              overflowY: "auto",
              maxHeight: "43vh",
              display: "flex",
              flexDirection: "column",
              flex: 1,
              scrollbarColor: "#232329",
              "&::-webkit-scrollbar": {
                width: "0",
                backgroundColor: "#2C2E33",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#232329",
                borderRadius: "3px",
                "&:hover": {
                  backgroundColor: "#81C784",
                },
              },
            }}
          >
            <Box
              sx={{
                color: "#fff",
                width: "100%",
                "& th": {
                  color: "#6C7293",
                  borderBottomColor: "#fff",
                },
                "& td": {
                  color: "#fff",
                  borderBottomColor: "#fff",
                },
              }}
            >
              <TableContainer>
                <Table
                  aria-label="simple table"
                  sx={{
                    td: {
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    },
                    th: {
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    },
                    thead: {
                      position: "sticky",
                      top: 0,
                      zIndex: 1,
                    },
                  }}
                >
                  <TableHead>
                    <TableRow>
                      <TableCell>{/* <StyledCheckBox /> */}</TableCell>
                      <TableCell align="center">Client Name</TableCell>
                      <TableCell align="center">Side</TableCell>
                      <TableCell align="center">Asset</TableCell>
                      <TableCell align="center">Fiat</TableCell>
                      <TableCell align="center">Rate</TableCell>
                      <TableCell align="center">Limit</TableCell>
                      <TableCell align="center">Available</TableCell>
                      <TableCell align="center">Date</TableCell>
                      <TableCell align="center">Payment Method</TableCell>
                      <TableCell align="center">Status</TableCell>
                      <TableCell align="center">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {Ads?.ads.map((row: any, index: number) => (
                      <TableRow
                        key={index}
                        sx={{
                          "&:last-child td, &:last-child th": {
                            borderBottom: "none",
                          },
                        }}
                      >
                        <TableCell
                          align="center"
                          style={{
                            color: "#6C7293",
                            borderBottomColor: "#2C2E33",
                            fontFamily: "DM Sans",
                            fontWeight: "400",
                            fontSize: "14px",
                            cursor: "pointer",
                          }}
                        >
                          <StyledCheckBox
                            checked={selectedRows.includes(row.id)}
                            onChange={() => handleSelectRow(row.id)}
                          />
                        </TableCell>
                        <TableCell align="center" scope="row">
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >
                            <Image
                              src="/Profile4.png"
                              height={30}
                              width={30}
                              alt=""
                              style={{ borderRadius: "50%" }}
                            />
                            {row.advertiser.firstName}
                          </Box>
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{
                            color:
                              row.side.toLowerCase() === "buy"
                                ? "#00D25B"
                                : "#FC424A",
                          }}
                        >
                          {row.side}
                        </TableCell>

                        <TableCell align="center">{row.coin.symbol}</TableCell>
                        <TableCell align="center">{row.fiat.symbol}</TableCell>
                        <TableCell align="center">{row.price}</TableCell>
                        <TableCell align="center">{row.limit}</TableCell>
                        <TableCell align="center">{row.available}</TableCell>
                        <TableCell align="center">
                          {formatDate(row.createdAt)}
                        </TableCell>
                        <TableCell align="center">
                          {row.paymentMethods.map(
                            (paymentMethod: any, index: number) => (
                              <>
                                <Box
                                  key={index}
                                  sx={{
                                    dispaly: "flex",
                                    flexDirection: "column",
                                  }}
                                >
                                  <span>{paymentMethod.name}</span>
                                </Box>
                              </>
                            )
                          )}
                        </TableCell>

                        <TableCell align="center">
                          <StatusBtn
                            style={{
                              ...getStatusStyles(
                                row.isApproved ? "Approved" : "Pending"
                              ),
                              background: "transparent",
                            }}
                          >
                            {row.isApproved ? "Approved" : "Pending"}
                          </StatusBtn>
                        </TableCell>
                        <TableCell align="center">
                          <ActionBox>
                            {row.isApproved === true ? (
                              <div
                                title={
                                  !selectedRows.includes(row.id)
                                    ? "click on checkbox to cancel"
                                    : ""
                                }
                                style={{
                                  cursor: !selectedRows.includes(row.id)
                                    ? "not-allowed"
                                    : "pointer",
                                }}
                              >
                                <ActionBtn
                                  sx={{
                                    color: "#FC424A",
                                    border: "1px solid #FC424A",
                                    cursor: !selectedRows.includes(row.id)
                                      ? "not-allowed"
                                      : "pointer",
                                    ":disabled": {
                                      color: "rgba(252, 66, 74, 0.5)",
                                      border:
                                        "1px solid rgba(252, 66, 74, 0.5)",
                                    },
                                  }}
                                  onClick={() => handleUpdateAd(index)}
                                  disabled={!selectedRows.includes(row.id)}
                                >
                                  cancel !
                                </ActionBtn>
                              </div>
                            ) : (
                              <div
                                title={
                                  !selectedRows.includes(row.id)
                                    ? "click on checkbox to Approve"
                                    : ""
                                }
                                style={{
                                  cursor: !selectedRows.includes(row.id)
                                    ? "not-allowed"
                                    : "pointer",
                                }}
                              >
                                <ActionBtn
                                  sx={{
                                    cursor: !selectedRows.includes(row.id)
                                      ? "not-allowed"
                                      : "pointer",
                                    ":disabled": {
                                      color: "#6C7293",
                                      border: "1px solid #6C7293",
                                      cursor: "not-allowed  !important",
                                    },
                                  }}
                                  onClick={() => handleUpdateAd(index)}
                                  disabled={!selectedRows.includes(row.id)}
                                >
                                  Approve
                                </ActionBtn>
                              </div>
                            )}
                          </ActionBox>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        </ShillerTable>
      </IP2PWrapper>
    </IP2PContainer>
  );
};

export default IP2P;

const ActionBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
}));

const ActionBtn = styled(Button)(() => ({
  background: "transparent",
  color: "#fff",
  border: "1px solid #6C7293",
  borderRadius: "4px",
  padding: "5px 10px",
  marginBottom: "5px",
  fontSize: "14px",
  fontFamily: "DM Sans",
  fontWeight: 400,
  "&:hover": {
    background: "#2C2E33",
  },
}));

export const StyledCheckBox = styled(Checkbox)(() => ({
  color: "#575B66",
  padding: "0 !important",

  "&.Mui-checked": {
    color: "#D6FC3E",
  },
}));
