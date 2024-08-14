import React, { useEffect, useState } from "react";
import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import ModalWithDropdown from "./MenuDropdown";
import Link from "next/link";
import CurvedShape from "../../../public/homepage2/CurvedShape";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { useQuery } from "@apollo/client";

import Avatar1 from "./../../../public/nav/Avatar1.svg";
import Avatar2 from "./../../../public/nav/Avatar2.svg";
import Avatar3 from "./../../../public/nav/Avatar3.svg";
import Avatar4 from "./../../../public/nav/Avatar4.svg";
import Avatar5 from "./../../../public/nav/Avatar5.svg";
import { useAuth } from "@/context/AuthProvider";
import { CountryInfo, getCountryCountryCode } from "@/utils/ip-info";

function toOneDecimalPlaceWithoutRounding(number) {
  // Convert the number to a string
  let numStr = number.toString();

  // Find the position of the decimal point
  let decimalIndex = numStr.indexOf(".");

  // If there's no decimal point, return the number as is
  if (decimalIndex === -1) {
    return number;
  }

  // Extract the portion of the string up to one digit after the decimal point
  let truncatedStr = numStr.slice(0, decimalIndex + 2);

  // Convert the truncated string back to a number
  return Number(truncatedStr);
}

const TopNavbar = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [selectedAvatar, setSelectedAvatar] = useState<any>(1);
  const [avatar, setAvatar] = useState<string>(Avatar1);
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

  const { user } = useAuth();

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: countrInfo?.info
          ? countrInfo?.country?.code?.toLocaleUpperCase()
          : "KES",
        value: "1",
      },
    },
  });

  useEffect(() => {
    //refecth every 60 seconds
    const interval = setInterval(() => {
      refetchCurrencyRates();
    }, 1000 * 60 * 60);

    return () => clearInterval(interval);
  }, [refetchCurrencyRates]);

  let currencyRate = 0;

  if (currencyRates && currencyRates.currencyRate) {
    currencyRate = toOneDecimalPlaceWithoutRounding(
      currencyRates.currencyRate.data.value
    );
  }

  useEffect(() => {
    getCountryCountryCode()
      .then((data) => {
        console.log("User IP: -> ", data);
        setCountryInfo(data);
      })
      .catch((error) => {
        console.error("Error getting user IP info: ", error);
      });
  }, [router]);

  useEffect(() => {
    if (user?.photo && !user.photo.includes("avatar")) {
      const val = Number(user.photo);
      if (val === 1) {
        setAvatar(Avatar1);
      } else if (val === 2) {
        setAvatar(Avatar2);
      } else if (val === 3) {
        setAvatar(Avatar3);
      } else if (val === 4) {
        setAvatar(Avatar4);
      } else if (val === 5) {
        setAvatar(Avatar5);
      }
      setSelectedAvatar(`${val}`);
    } else {
      setSelectedAvatar("1");
    }
  }, [user]);

  return (
    <NavContainer>
      <NavWrapper>
        <Link href="/landing/singleProduct">
          <Box
            sx={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              zIndex: 2,
              padding: "0 20px",
              height: "100%",

              // "&::before": {
              //   content: '""',
              //   position: "absolute",
              //   top: 0,
              //   left: "-20px",
              //   width: "calc(100% + 40px)",
              //   height: "100%",
              //   zIndex: -1,
              //   background: "#131316",
              //   clipPath: "path('M0 0 C50 10, 170 -5, 325 10 C400 85, 400 60, 450 20 V100 H0 Z')",
              // },
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: "5px",
                alignItems: "flex-start",
                height: "20px",
                paddingRight: "5px",
              }}
            >
              <Image src="/nav/dropDown.svg" height={10} width={10} alt="" />
              <Image
                src={
                  countrInfo?.country?.url
                    ? countrInfo?.country?.url
                    : "/nav/flag.svg"
                }
                width={21}
                height={21}
                alt=""
              />
            </Box>
            <Typography
              sx={{
                color: "white",
                fontWeight: 300,
                display: "flex",
                gap: "2px",
                fontSize: "1.1rem",
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  color: "#D6FC3E",
                  fontSize: "10px",
                  fontWeight: "400",
                  lineHeight: "1.4rem",
                }}
              >
                KES
              </span>
              {currencyRate}
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: "2px",
                flexDirection: "column",
                paddingTop: "8px",
              }}
            >
              <Image src="/live8.gif" height={12} width={12} alt="" />
              <Typography
                sx={{
                  color: "white",
                  height: "3px",
                  width: "10px",
                  fontSize: "7px",
                }}
              >
                {" "}
                LIVE
              </Typography>
            </Box>
          </Box>
        </Link>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            "& img": {
              cursor: "pointer",
              backdropFilter: "blur(5px)",
              "&:last-of-type": {
                marginRight: "0",
                gap: "0px",
              },
            },
          }}
        >
          <Image
            src="/nav/arrow-2.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            // onClick={() => router.push("/instant-pay/ip2p")}
            onClick={() => router.push("/transfer")}
          />

          <Image
            src="/nav/wallet-3.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/wallet")}
          />

          <Image
            src={avatar}
            alt="menu icon"
            width={20}
            height={20}
            onClick={handleOpen}
            style={{ cursor: "pointer" }}
          />

          <ModalWithDropdown open={open} handleClose={handleClose} />
        </Box>
      </NavWrapper>

      <CurvedShape />
      <Box
        sx={{
          position: "absolute",
          background: "#000",
          width: "100%",
        }}
      ></Box>
    </NavContainer>
  );
};

export default TopNavbar;
