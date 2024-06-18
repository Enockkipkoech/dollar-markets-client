import { Box, styled } from "@mui/material";

export const CurrencyBollarTable = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  margin: "20px 10px",
  padding: "20px",
  border: "1px solid #27282B",
  borderRadius: "8px",
  backgroundColor: "#21212680",
  h1: {
    color: "#F4F5F7",
    fontSize: "16px",
    fontWeight: "700",
    fontFamily: "DM Sans",
  },
  ".subscribe__box": {
    display: "flex",
    flexDirection: "row",
    marginTop: "8px",
    paddingLeft: "10px",

    span: {
      color: "#F4F5F7",
      fontSize: "12px",
      fontWeight: "400",
      fontFamily: "DM Sans",
    },
  },
}));

export const TheTable = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "20px",

  table: {
    backgroundColor: "",
    thead: {
      backgroundColor: "#1C1C21",
      td: {
        color: "#F4F5F7",
        fontSize: "12px",
        fontWeight: "700",
      },
    },
    tr: {
      "&:nth-child(even)": {
        backgroundColor: "#1C1C21",
      },
    },
    td: {
      padding: "10px",
      fontFamily: "Arial",
      border: "none",
    },
    tbody: {
      td: {
        color: "#fff",
        fontSize: "12px",
        fontWeight: "400",
      },
      img: {
        marginRight: "2px",
      },
      ".change": {
        fontWeight: "700",
      },
    },
  },

  //even rows to have a different background color
}));
