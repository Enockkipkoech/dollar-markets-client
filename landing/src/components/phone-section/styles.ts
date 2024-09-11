import { Box, styled, Typography } from "@mui/material";

export const PhoneContainer = styled(Box)({
  display: "flex",
  width: "100%",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "auto",
  background: "#131316",
  padding: "20% 0",
});

export const PhoneWrapper = styled(Box)(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "90%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
  gap: "24px",
}));

export const PhoneGrid = styled(Box)(({}) => ({
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "auto",
    alignItems: "start",
    justifyContent: "center",
    gap: "20px",
  }));

  export const PhoneTitle = styled(Box)(({}) => ({
    color: "#FFF",
    fontSize: "36px",
    fontFamily: "DM Sans",
    fontWeight: 700,
    textAlign: "start",
    width: "100%",
    span: {
      whiteSpace: 'nowrap',
    },
    h1: {
      display: 'inline',
      color: "#D6FC3E",
      fontSize: "36px",
      fontFamily: "DM Sans",
      fontWeight: 500,
      textAlign: "start",
      margin: 0,
    },
  }));

export const PhoneTitle2 = styled(Box)(({}) => ({
  color: "#BCB0C7",
  fontSize: "15.125px",
  fontFamily: "DM Sans",
  fontWeight: 400,
  textAlign: "start",
  width: "100%",
}));

export const PhoneWc = styled(Box)(({}) => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "24px",
}));

export const PhoneCard = styled(Box)(({}) => ({
    height: "auto",
    width: "100%",
    padding: "4px 1px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#18181C",
}));

export const PhoneCardWrapper = styled(Box)(({}) => ({
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
}));

export const PhoneGrid2 = styled(Box)(({}) => ({
    display: "flex",
    flexDirection: "column",
    width: "90%",
    height: "auto",
    alignItems: "start",
    justifyContent: "center",
    gap: "20px",
    textAlign: "left",
    marginTop:"20px",

    h1: {
        color: "#FFF",
        fontSize: "32px",
        fontFamily: "DM Sans",
        fontWeight: 700,
        textAlign: "start",
    },
    p: {
        color: "#BCB0C7",
        fontSize: "14px",
        fontFamily: "DM Sans",
        fontWeight: 400,
        textAlign: "start",
    },
}));
