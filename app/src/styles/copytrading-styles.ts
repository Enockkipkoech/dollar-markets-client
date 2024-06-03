import { Box, styled } from "@mui/material";

export const PeopleEarninWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "40px 15px 15px 15px",
  h1: {
    fontSize: "28px",
    fontFamily: "Inter",
    fontWeight: "700",
    color: "#0063F5",
    textAlign: "center",
  },
  span: {
    fontSize: "14px",
    fontFamily: "Inter",
    fontWeight: "400",
    color: "#415156",
    textAlign: "center",
  },
}));

export const EarninContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  fontFamily: "Inter",
  padding: "40px 0 0 0",
  marginBottom: "20px",
  gap: "10px",
  height: "calc(100vh - 300px)",

  ".people-earning": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",

    flexDirection: "row",
    justfyContent: "space-between",
    width: "330px",
    height: "80px",
    background: "#FFFFFF",
    borderRadius: "8px",
    boxShadow: "0px 2px 4px 0px #00000013",
    padding: "0 15px",

    ".individual-earning": {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justfyContent: "center",
      img: {
        width: "33px",
        height: "32px",
        borderRadius: "6px",
      },

      ".name_amount": {
        display: "flex",
        flexDirection: "column",
        marginLeft: "10px",
        gap: "2px",
        header: {
          fontWeight: "500",
          fontSize: "16px",
        },
        span: {
          fontSize: "14px",
          fontWeight: "400",
          color: "#0063F5",
        },
      },
    },

    ".timer_box": {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#F0F0F0",
      borderRadius: "8px",
      width: "73px",
      height: "32px",
      padding: "0 10px",

      img: {
        width: "20px",
        height: "20px",
      },

      span: {
        fontSize: "12px",
        fontWeight: "400",
        color: "#0063F5",
      },
    },
  },
}));
