import { Box, styled } from "@mui/material";

export const TContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "auto",
  width: "100%",
  position: "relative",
  padding: "30px",
  marginTop: "20px",
});

export const TCard = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "324px",
  backgroundColor: "#151717",
  borderRadius: "15px",
});

export const TWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
  gap: "10px",
  padding: "5% 0",
});

export const TImage = styled(Box)({
  display: "flex",
  width: "100%",
  height: "100%",
  justifyContent: "center",
});

export const Ttitle = styled(Box)({
  width: "100%",
  height: "auto",
  display: "flex",
  fontFamily: "Manrope",
  fontWeight: "800",
  fontSize: "19.92px",
  color: "#FFFFFF",
  alignItems: "center",
  justifyContent: "center",
});

export const Tsub = styled(Box)({
  width: "80%",
  height: "auto",
  display: "flex",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "11.95px",
  color: "#B9C8F3",
  textAlign: "center",
  justifyContent: "center",
});

export const Tgrid = styled(Box)({
  display: "flex",
  width: "70%",
  height: "100%",
  justifyContent: "center",
  alignItems: "center",
});

export const Tnumber = styled(Box)({
  display: "flex",
  width: "100%",
  height: "100%",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Manrope",
  fontWeight: "800",
  textAlign: "center",

  h1: {
    fontFamily: "Manrope",
    fontWeight: "800",
    fontSize: "15.93px",
    color: "#FFFFFF",
  },
  h2: {
    fontFamily: "Manrope",
    fontWeight: "800",
    fontSize: "9.96px",
    color: "#B9C8F3",
  },
});

export const Tcontent = styled(Box)({
  display: "flex",
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
});

export const CarouselCustomDotsContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  position: "absolute",
  translate: "transform: translateX(-50%)",
  bottom: "40px",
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
    background: "#ffffff",
    zIndex: 2,
    "&.active": {
      background: "#a6a6a6",
    },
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
  width: "100%",
  height: "auto",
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
  },
}));