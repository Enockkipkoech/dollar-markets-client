import { Badge, Box, InputBase, styled } from "@mui/material";

export const TopNavbarContainer = styled(Box)(() => ({
  background: "#18181C",
  color: "#fff",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
}));

export const TopNavbarWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "1rem 2rem",
  alignContent: "center",
  width: "100%",
}));

export const SearchBox = styled(Box)(() => ({
  display: "flex",
  gap: "10rem",
  alignItems: "center",
}));

export const MenuBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  marginRight: "4rem",
}));

export const SearchInputWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
}));

export const SearchIconWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0, 2),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  pointerEvents: "none",
}));

export const SearchBoxContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  backgroundColor: "#232329",
  borderRadius: theme.shape.borderRadius,
  padding: "2px 4px",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.2)",
  maxWidth: "525px",
  width: "100%",
  height: "41px",
  flex: 1,
  justifyContent: "space-between",
}));

export const SearchInput = styled(InputBase)(({ theme }) => ({
  marginLeft: theme.spacing(1),
  color: "#fff",
  fontFamily: "DM Sans",
  borderRadius: "14px",
  padding: "0 15px",
  flex: 1,
  "& input::placeholder": {
    color: "#6C7293",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "14px",
  },
}));

export const ConnectBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "4rem",

  div: {
    button: {
      background: "#D6FC3E !important",
      borderRadius: "4px !important",
      padding: "4px 4px !important",
      fontFamily: "DM Sans !important",
      width: "162px !important",
      height: "36px !important",
      color: "#000 !important",
      fontSize: "15px !important",
      fontWeight: "600 !important",
      display: "flex !important",
      justifyContent: "center !important",
      alignItems: "center !important",
      gap: "5px !important",
      cursor: "pointer !important",

      "& > div:last-child": {
        padding: "0px  !important",
        background: "#D6FC3E !important",
        border: "1px solid #D6FC3E !important",
        borderRadius: "4px !important",
        "& > div": {
          color: "#000 !important",
        },
      },
    },
  },
}));

export const ConnectBtn = styled(Box)(() => ({
  borderRadius: "4px",
  background: "#D6FC3E",
  padding: "0 4px",
  fontFamily: "DM Sans",
  width: "162px",
  height: "36px",
  color: "#000",
  fontSize: "15px",
  fontWeight: 600,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "5px",
  cursor: "pointer",
}));

export const NotificationBadge = styled(Badge)({
  "& .MuiBadge-dot": {
    backgroundColor: "#4CAF50",
    color: "#FFFFFF",
    paddingTop: "10px",
  },
});
