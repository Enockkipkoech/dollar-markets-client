import { Box, Button, Checkbox, keyframes, styled } from "@mui/material";
import { text } from "stream/consumers";

export const CardContainer = styled(Box)(() => ({
  background: "#EDF1F7",
  borderRadius: "12px",
  padding: "5%",
  marginTop: "10px",
  

  ".balance": {
    fontFamily: "Roboto",
    fontSize: "18px",
    fontWeight: "600",
  },
  ".title": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400",
  },
  ".currency": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400",
    display: "flex",
    alignItems: "center",
    justifyContent: "end",
    width: "100%",
  },
}));

export const ItemsRow = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
}));
export const ItemsColumn = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  justifyContent: "flex-start",
  alignItems: "flex-start",
}));

export const InstantText = styled(Box)(() => ({
  fontFamily: "Roboto",
  fontSize: "12px",
  fontWeight: "400",
  color: "#828282",
}));

//ip2p

export const SwapContainer  = styled(Box)(() => ({
display: "flex",
flexDirection: "column",
width: "100%",
height: "auto",
gap: "30px",
h1: {
  fontFamily: "DM Sans",
  fontSize: "28px",
  fontWeight: "700",
  color:" var(--white-100, #FFF)",
},
h2: {
  fontFamily: "DM Sans",
  fontSize: "28px",
  fontWeight: "700",
  color:"#D6FC3E",
}
}));

export const TextContainer  = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "auto",
  textAlign: "start",
  h1: {
    fontFamily: "DM Sans",
    fontSize: "28px",
    fontWeight: "700",
    color:" var(--white-100, #FFF)",
  },
  h2: {
    fontFamily: "DM Sans",
    fontSize: "28px",
    fontWeight: "700",
    color:"#D6FC3E",
  }
  }));

  export const SwapCard = styled(Box)(() => ({
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "182px",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: "url('/NBG.svg')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition : "center",
    borderRadius: "8px",
    gap: "6px",
    h1: {
      fontFamily: "DM Sans",
      fontSize: "18px",
      fontWeight: "700",
      color:" #D6FC3E",
      marginBottom: "15px",
    },
    p: {
      fontFamily: "Poppins",
      fontSize: "12px",
      fontWeight: "400",
      color:" #FFF",
      width: "90%",
    }
  }));

  export const CardWrapper = styled(Box)(() => ({
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "auto",
    h1: {
      fontFamily: "DM Sans",
      fontSize: "18px",
      fontWeight: "700",
      color:" #D6FC3E",
      marginBottom: "15px",
    },
    p: {
      fontFamily: "Poppins",
      fontSize: "12px",
      fontWeight: "400",
      color:" #FFF",
      width: "90%",
    }
  }));
  


export const Ip2pContainer = styled(Box)(() => ({
  h1: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: "18px",
    fontWeight: "600",

  },
}));

export const BuySellTabsWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  // border: "0.5px solid #000000",
  background: "#18181C",
  // width: "191px",
  width: "fit-content",
  height: "44px",
  borderRadius: "4px",
  padding: "0 5px",
}));

export const BuySellTab = styled(Button)(() => ({
  borderRadius: "5px",
  cursor: "pointer",
  color: "#FFFFFF", //"#707070",
  minWidth: "88px",
  height: "36px",
  textTransform: "none",
  fontFamily: "Montserrat",
  fontSize: "16px",
  fontWeight: "400",

  "&.active": {
    background: "#26262C", //"#D3D3D3"
    color: "#FFFFFF", //"#707070",
  },
}));

export const ItemsSelectBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  height: "59px",
  background: "#18181C", //"#FFFFFF",
  marginTop: "15px",
  border: "1px solid #8282821A",
  boxShadow: "0px 2px 114px 0px #0000000D",
  borderRadius: "4px",
  padding: "0 10px",
}));

export const AdContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  overflowX: "hidden",
  overflowY: "auto",
  marginTop: "10px",
  gap: "10px",
  height: "calc(100vh - 320px)",
  padding: "10px 0",
  // background:"blue",
  h2: {
    fontFamily: "Montserrat",
    fontSize: "10px",
    fontWeight: "400",
    color: "#2752E7",
    width: "100%",
    marginLeft: "10px",
    // textAlign: "center",
  },
}));

export const AdCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  background: "#18181C", //"#FFFFFF",
  width: "100%",
  // minHeight: "124px",
  height: "auto",
  borderRadius: "8px",
  padding: "10px 12px 20px 10px",
  ".ad-user-icon": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    width: "10px",
    height: "10px",
    marginRight: "5px",
    img: {
      width: "100%",
      height: "100%",
      borderRadius: "inherit",
    },
  },
  header: {
    fontFamily: "Roboto",
    color: "#FFFFFF", //"#242424",
    fontSize: "14px",
  },

  ".desc": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    fontFamily: "Montserrat",
    color: "#707070",
    fontSize: "10px",
    fontWeight: "400",
    width: "fit-content",
    p: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      "&:not(:first-of-type)": {
        margin: "auto 5px",
      },
      "&:first-of-type": {
        marginRight: "5px",
      },
      svg: {
        margin: "1px 1px 0 0",
        width: "8px",
        height: "8px",
      },
    },
  },
  ".instant-pay-tag": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "500",
    color: "#5474FD",
  },

  ".amount": {
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
    color: "#FFFFFF", //"#242424",
  },
  ".grayFade": {
    fontFamily: "Montserrat",
    fontSize: "10px",
    fontWeight: "400",
    color: "#707070",
    marginRight: "5px",
    span: {
      color: "#FFFFFF", //"#242424",
      fontWeight: "500",
    },
  },
}));

export const BuySellBtn = styled(Button)(() => ({
  width: "83px",
  height: "32.5px",
  borderRadius: "6px",
  textTransform: "none",
  fontFamily: "Inter",
  fontSize: "14px",
  fontWeight: "600",
  color: "#FFFFFF",
  background: "#2EBD85",
  transition: "all 0.3s ease-in-out",
}));

export const OrderCreatedContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  top: "0",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "0 3%",
  ".ad-poster-name": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "40px",
    gap: "10px",
    h1: {
      fontFamily: "Montserrat",
      fontSize: "14px",
      fontWeight: "400",
      color:
        theme.palette.mode === "dark" ? theme.palette.primary.main : "#000E08",
    },
    h6: {
      fontFamily: "Montserrat",
      fontSize: "10px",
      fontWeight: "400",
      color:
        theme.palette.mode === "dark" ? theme.palette.primary.main : "#797C7B",
    },
  },
  ".orderTitle": {
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
    color:
      theme.palette.mode === "dark" ? theme.palette.primary.main : "#242424",
  },
  ".payWithin": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "500",
    textAlign: "end",
    color:
      theme.palette.mode === "dark" ? theme.palette.primary.main : "#000E08",
  },
  ".timeLeft": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "500",
    color: theme.palette.secondary.main,
    textAlign: "end",
    marginTop: "5px",
  },
  ".text": {
    fontFamily: "Montserrat",
    fontSize: "12px",
    fontWeight: "600",
    color:
      theme.palette.mode === "dark" ? theme.palette.primary.main : "#242424",
  },
  ".desc": {
    fontFamily: "Montserrat",
    fontSize: "12px",
    fontWeight: "400",
    color: "#707070",
    svg: {
      cursor: "pointer",
    },
  },
}));

// Define the shake keyframes
const shake = keyframes`
0%, 100% { transform: rotate(0); }
50% { transform: rotate(1deg); }
50% { transform: rotate(-1deg); }
`;

export const ViewSellerBtn = styled(Button)(() => ({
  textTransform: "none",
  color: "#000E08",
  fontFamily: "Montserrat",
  fontWeight: "400",
  fontSize: "12px",
  background: "#F2F7FB",
  svg: {
    marginLeft: "5px",
  },
  animation: `${shake} 0.8s ease-in-out infinite`,
  ":hover": {
    background: "#F2F7FB",
  },
}));

export const ToChatBtn = styled(Button)(() => ({
  textTransform: "none",
  background: "#F2F7FB",
  minWidth: "29px",
  height: "29px",
  width: "29px",
  borderRadius: "50%",

  ":hover": {
    background: "#F2F7FB",
  },
}));

// export const GetListedBox = styled(Box)(() => ({
//   display: "flex",
//   padding: "10px",
//   background: "#18181C",
//   width: "100%",
//   borderRadius: "8px",
// }));

export const GetListedBtn = styled(Button)(() => ({
  textTransform: "none",
  background: "#1C1C21",
  color: "#575B66",
  fontFamily: "DM Sans",
  borderRadius: "2px",
  width: "95px",
  height: "36px",
  svg: {
    color: "#575B66",
    height: "15px",
    weight: "15px",
  },
  ":hover": {
    background: "#1C1C21",
  },
}));

//Post AD styles
export const PriceTypeContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  padding: "20px 20px 30px 20px",
  background: "#18181C",
  marginTop: "20px",
  borderRadius: "8px",

  label: {
    fontFamily: "DM Sans",
    fontSize: "12px",
    fontWeight: "400px",
    marginBottom: "10px",
    color: "#575B66",
    span: {
      fontWeight: "700",
    },
  },
}));

export const ValueAddMinusBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  background: "#1E1E24",
  height: "48px",
  borderRadius: "3px",
  marginBottom: "5px",
  padding: "10px",
  color: "#575B66",
  fontFamily: "DM Sans",

  svg: {
    color: "#575B66",
    width: "15px",
  },

  input: {
    background: "transparent",
    textAlign: "center",
    color: "#575B66",
    fontFamily: "DM Sans",
    fontSize: "16px",
    border: "2px solid transparent",
    "&:focus": {
      border: "none",
      outline: "none",
    },
  },

  '& input[type="number"]::-webkit-outer-spin-button, & input[type="number"]::-webkit-inner-spin-button':
    {
      "-webkit-appearance": "none",
      margin: 0,
    },
  '& input[type="number"]': {
    "-moz-appearance": "textfield",
  },
}));

export const CheckBoxesContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  height: "48px",
  background: "#1C1C21",
  padding: "10px",
  borderRadius: "3px",
  color: "#575B66",
  fontFamily: "DM Sans",
  fontSize: "12px",
  fontWeight: "400",
  cursor: "pointer",
  img: {
    maxHeight: "20px",
  },
}));

export const StyledCheckBox = styled(Checkbox)(() => ({
  color: "#575B66",
  padding: "0 !important",

  "&.Mui-checked": {
    color: "#D6FC3E",
  },
}));
