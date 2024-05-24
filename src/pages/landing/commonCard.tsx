import React from "react";
import Image from "next/image";
import { CardWhiteTypo } from "@/styles/Typos";
import { Box } from "@mui/material";
import { useQuery } from "@apollo/client";
import { GET_FIAT_WALLET_QUERY } from "./../../queries/payment";

const CommonCard = () => {
  const { loading, error, data } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // get BTC price

  return data.fiatWallet ? (
    <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mt: "4%",
        }}
      >
        <Box
          sx={{
            color: "#FFFFFF",
            fontFamily: "Inter",
            fontSize: "9px",
            fontWeight: "400",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              alignItems: "start",
              justifyContent: "space-between",
            }}
          >
            <Box>
              {/* <FormControl sx={{ m: 1, minWidth: 70 }} size="small">
              <InputLabel id="demo-select-small-label">Age</InputLabel>
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                // value={age}
                label="Age"
                // onChange={handleChange}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl> */}
              Select
            </Box>
            <CardWhiteTypo style={{ fontSize: "20px", fontFamily: "Inter" }}>
              KES{" "}
              {Number(
                data.fiatWallet.balance ? data.fiatWallet.balance : 0
              ).toFixed(2)}
            </CardWhiteTypo>
          </Box>
        </Box>
        <Box>
          <Image
            src="/landing/graph.svg"
            alt="landing graph"
            width={150}
            height={50}
          />
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: "2px" }}>
        <Box
          sx={{
            color: "#FFFFFF",
            fontFamily: "Inter",
            fontSize: "9px",
            fontWeight: "400",
          }}
        >
          +0.17
        </Box>
        <Box
          sx={{
            height: "19px",
            width: "130px",
            color: "#FFFFFF",
            borderRadius: "4px",
            fontFamily: "Inter",
            fontSize: "9px",
            fontWeight: "400",
            background: "skyblue",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          $1.000 = +01565BTC
        </Box>
      </Box>
    </Box>
  ) : (
    <p>Loading...</p>
  );
};

export default CommonCard;
