import { Box, styled } from "@mui/material";

export const CardContainer = styled(Box)(() => ({
  background: "#EDF1F7",
  borderRadius: "12px",
  padding: "5%",
  marginTop: "10px",

  ".balance": {
    fontFamily: "Roboto",
    fontSize: "18px",
    fontWeight: "600"
  },
  ".title": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400"
  },
  ".currency": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400",
    display: "flex",
    alignItems: "center",
    justifyContent: "end",
    width: "100%"
  }
}));

export const ItemsRow = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center"
}));
export const ItemsColumn = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  justifyContent: "flex-start",
  alignItems: "flex-start"
}));

export const InstantText = styled(Box)(() => ({
  fontFamily: "Roboto",
  fontSize: "12px",
  fontWeight: "400",
  color: "#828282"
}));
