import { Box, styled } from "@mui/material";

interface MainWrapperProps {
  height?: string;
}

export const MainWrapper = styled(Box)<MainWrapperProps>(
  ({ theme, height }) => ({
    height: height ? height : "calc(100vh - (57px + 49px))",
    width: "100%",
    backgroundColor: theme.palette.background.default,
    overflowY: "auto",
    overflowX: "hidden",

    //hide scrollbar
    "&::-webkit-scrollbar": {
      display: "none",
    },
  })
);
export const AuthWrapper = styled(Box)<MainWrapperProps>(
  ({ theme, height }) => ({
    height: "100vh",
    width: "100%",
    backgroundColor: theme.palette.background.default,
    overflowY: "auto",
    overflowX: "hidden",

    //hide scrollbar
    "&::-webkit-scrollbar": {
      display: "none",
    },
  })
);

export const SubPagesWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  height: "100%",
  padding: "20px 15px 0 15px",
  position: "relative",
}));

export const FieldBoxWithAButton = styled(Box)(({ theme }) => () => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  height: "48px",
  width: "100%",
  // background: theme.palette.mode === "dark" ? "" : "#F8F9FA",
  border: theme.palette.cardBorder.default,
  borderRadius: "4px",
  marginTop: "20px",
  padding: "8px 10px",

  ".icon": {
    cursor: "pointer",
    width: "14px",
    height: "14px",
  },

  h1: {
    fontSize: "10px",
    fontWeight: "300",
    color: "#6C6C6C",
  },

  input: {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",

    fontSize: "12px",
    fontWeight: "400",
    color: "#415156",
    "::placeholder": {
      color: "#415156",
    },
  },

  span: { fontSize: "12px", fontWeight: "400", color: "#415156" },
}));

export const InnerDrawer = styled(Box)(() => ({
  position: "relative",
  minHeight: "448px",
  overflow: "auto",
  color: "black",
  borderTopLeftRadius: "30px",
  borderTopRightRadius: "30px",
  padding: "30px 20px 40px 20px !important",
  fontFamily: "Inter",

  // border:"1px solid red",

  img: {
    position: "absolute",
    right: "30px",
    top: "30px",
    cursor: "pointer",
  },
  header: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#000000",
  },
  p: {
    marginTop: "8px",
    fontSize: "12px",
    fontWeight: "400",
    color: "#415156",
  },
  label: {
    display: "flex",
    fontSize: "12px",
    fontWeight: "400",
    fontFamily: "DM Sans",
    marginTop: "40px",
    marginBottom: "10px",
  },
}));
export const InstantDrawer = styled(Box)(() => ({
  position: "relative",
  minHeight: "448px",
  overflow: "auto",
  color: "black",
  borderTopLeftRadius: "30px",
  borderTopRightRadius: "30px",
  padding: "30px !important",
  fontFamily: "Inter",

  header: {
    fontSize: "28px",
    fontWeight: "600",
    color: "#000000",
  },
  p: {
    marginTop: "10px",
    ontSize: "14px",
    fontWeight: "400",
    color: "#415156",
  },
  label: {
    display: "flex",
    fontSize: "10px",
    fontWeight: "400",
    fontFamily: "Roboto",
    marginTop: "40px",
    marginBottom: "10px",
  },
}));

export const ItemsSelect = styled("select")(() => ({
  height: "30px",
  maxWidth: "132.5px",
  padding: "5px",
  borderRadius: "5px",
  backgroundColor: "#18181C", //"#FAFAFA",
  color: "#707070",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontWeight: "500",
  fontSize: "14px",

  ":focus": {
    outline: "none",
  },
}));

export const LinkAnchor = styled(Box)(() => ({
  position: "absolute",
  top: "-10px",
}));
