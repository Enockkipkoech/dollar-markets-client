import { styled } from "@mui/material";
import { Box } from "@mui/material";

interface PWAContainerProps {
  noPadding?: boolean;
}

export const PWAContainer = styled(Box)<PWAContainerProps>(({ noPadding }) => ({
  display: "flex",
  flexDirection: "column",
  padding: noPadding ? "0" : "20px 15px 0 15px",
  position: "relative",
}));

export const RatesCardContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  // alignItems: "center",
  height: "auto",
  // minHeight: "300px",
  position: "relative",
  overflowY: "hidden",
  overflowX: "auto",
  gap: "10px",
  // background: "red",

  "&::-webkit-scrollbar": {
    display: "none",
  },
}));

export const CarouselButtons = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "10px",
  // gap: "10px",
  marginBottom: "5px",
  ".dots": {
    height: "8px",
    width: "8px",
    borderRadius: "50%",
    backgroundColor: "#707070",

    "&.active": {
      backgroundColor: "#fff",
      border: "1px solid #707070",
    },
  },
}));

export const RatesInput = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "20px",
  width: "100%",
  label: {
    fontFamily: "Montserrat",
    fontSize: "16px",
    fontWeight: "400",
    color: "#111111",
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    height: "48px",
    border: `1px solid ${theme.palette.inputBackground.default}`, //"1px solid #CFCFCF",
    background: theme.palette.inputBackground.default,
    borderRadius: "4px",
    padding: "10px",
    fontFamily: "Montserrat",
    fontSize: "16px",
    fontWeight: "400",
    color: "#707070",
    ":focus": {
      border: "1px solid #0063F5",
      outline: "none",
    },
    "::placeholder": {
      color: "#707070",
    },
  },
}));

export const RatesCard = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background: theme.palette?.cardBg?.main,
  width: "100%",
  minWidth: "100%",
  minHeight: "192px",
  padding: "10px",
  position: "relative",
  border: "1px solid #00000013",
  boxShadow: "0px 2px 4px 0px #00000013", //top, right, bottom, left, color
  borderRadius: "8px",

  h1: {
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "500",
    color: "#111111",
  },

  ".graph": {
    width: "72px",
    height: "54px",
    img: {
      width: "100%",
      height: "100%",
    },
  },

  h2: {
    fontFamily: "Montserrat",
    fontSize: "25px",
    fontWeight: "500",
    color: "#2752E7",
    width: "200px",
    overflowY: "hidden",
    overflowX: "auto",
    //hide scroll bar
    "&::-webkit-scrollbar": {
      display: "none",
    },

    span: {
      fontSize: "14px",
      fontWeight: "400",
      marginTop: "5px",
      marginRight: "5px",
    },
  },

  ".arrowUpDown": {
    width: "42px",
    height: "42px",
    img: {
      width: "100%",
      height: "100%",
    },
  },

  ".rates-token-switcher": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: "49px",
    width: "100%",
    borderRadius: "10px",
    marginTop: "15px",
  },
}));

export const CarouselContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  // height: "132px",
  position: "relative",
  overflowY: "hidden",
  overflowX: "auto",
  backgroundImage: "url(/CarouselBackground.svg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  borderRadius: "10px",
  zIndex: 1,
  marginY: "10px",
  "&::-webkit-scrollbar": {
    display: "none",
  },
}));

interface CarouselItemProps {
  backgroundImage?: string;
}

export const CarouselItem = styled(Box)<CarouselItemProps>((props) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "342px",
  height: "132px",
  backgroundImage: `url(${props.backgroundImage})`,
  backgroundSize: "contain",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  borderRadius: "8px",

  ".carouselContent": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "inherit",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(25, 29, 49, 0.4) 47.92%, rgba(25, 29, 49, 0.87) 79.17%)",
  },

  h1: {
    fontFamily: "Montserrat",
    fontSize: "18px",
    fontWeight: "600",
    color: "#FFFFFF",
    width: "80%",
    textAlign: "center",
  },
  ".user-details": {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "10px",
    gap: "5px",
    ".profileIcon": {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "24px",
      height: "24px",
      border: "1px solid #FFFFFF",
      borderRadius: "50%",

      img: {
        width: "22px",
        height: "22px",
        borderRadius: "50%",
      },
    },
    ".name": {
      fontFamily: "Montserrat",
      fontSize: "10px",
      fontWeight: "500",
      color: "#FFFFFF",
    },
    ".dot": {
      width: "4px",
      height: "4px",
      borderRadius: "50%",
      backgroundColor: "#FFFFFF",
    },
    ".lastSeen": {
      fontFamily: "Montserrat",
      fontSize: "10px",
      fontWeight: "400",
      color: "#FFFFFF",
    },
  },
}));

export const CarouselCustomDotsContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  position: "absolute",
  left: "calc(50% - 40px)",
  translate: "transform: translateX(-50%)",
  bottom: "10px",
  zIndex: 1,

  ".carousel_customDots__button": {
    padding: "5px 2.5px",
    cursor: "pointer",
  },
  ".carousel_customDots": {
    position: "relative",
    display: "flex",
    height: "1px",
    width: "15px",
    background: "var(--Grayscale-500, #A6A6A6)",
    zIndex: 2,
    "&.active": {
      background: "var(--White-01, #FFF);",
    },
  },
}));
