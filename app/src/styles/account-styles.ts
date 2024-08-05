import { Box, Button, styled } from "@mui/material";

export const AccountWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  height: "100%",
  paddingTop: "20px",
  position: "relative",
}));

export const SavingsCard = styled(Box)(() => ({
  display: "flex",
  background: "#0063F5",
  borderRadius: "12px",
  width: "331px",
  height: "141px",
  position: "relative",
}));

export const WithBackgroundImg = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  padding: "15px 20px",
  gap: "25px",
  width: "100%",
  height: "100%",
  background: "url('/savings-card-bg.svg')",
}));

export const CardTexts = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  fontFamily: "Inter",
  color: "#FFFFFF",
  ".smallText": {
    fontSize: "10px",
    fontWeight: "400",
  },
  ".bigText": {
    fontSize: "20px",
    fontWeight: "600",
  },
}));

export const FlexRowItems = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
}));

export const FlexColumnItems = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column", 
  boxSizing: "border-box",
  // alignItems: "center",
  justifyContent: "center",
}));

export const IconContainer = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  
  '& img': {
    width: '40px',   // Adjust size as needed
    height: '40px',  // Adjust size as needed
    marginBottom: '8px',  // Space between icon and text
  },
  
  '& p': {
    margin: 0,
    fontSize: '10px',  // Adjust text size as needed
    textAlign: 'center',
  },
});

export const CardButton = styled(Button)(() => ({
  width: "96.5px",
  height: "40px",
  background: "#F8F9FA",
  borderRadius: "4px",
  textTransform: "none",
  color: "#0063F5",
  padding: "0 !important",
  span: { fontSize: "12px", fontFamily: "Inter" },
  ":hover": {
    background: "#F8F9FA",
  },
}));

export const TransactionsBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "331px",
  marginTop: "20px",
  color: "#647082",

  header: {
    fontSize: "12px",
    fontFamily: "Inter",
    fontWeight: "400",
    color: "#000000",
    marginBottom: "10px",
  },

  ".items-box": {
    justifyContent: "space-between",
    borderTop: "1px solid #D8D8D8",
    fontWeight: "400",
    width: "100%",
    height: "59px",
    alignItems: "center",
    ".tx_Logo": {
      img: {
        width: " 37.58px",
        height: "15.22px",
      },
    },

    ".title": {
      fontFamily: "Roboto",
      fontSize: "12px",
    },
    ".desc": {
      marginTop: "6px",
      fontFamily: "Inter",
      fontSize: "10px",
    },
    ".currency": {
      textAlign: "right",
    },
  },
}));
