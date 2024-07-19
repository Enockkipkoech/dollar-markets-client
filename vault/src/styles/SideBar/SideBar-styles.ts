import { Badge, Box, styled, Typography } from "@mui/material";
interface AdminMenuItemProps {
  isactive: boolean;
}

export const SideBarContainer = styled(Box)(() => ({
  display: "flex",
  background: "#18181C",
  width: "15vw",
  height: "100vh",
}));

export const SideBarWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "2rem",
  height: "100%",
  width: "100%",
}));

export const MainLogo = styled(Box)(() => ({
  display: "flex",
  padding: "2rem 0 1rem 2rem",
}));

export const AdminBox = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 2rem",
}));

export const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#44b700",
    color: "#44b700",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    "&::after": {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      animation: "ripple 1.2s infinite ease-in-out",
      border: "1px solid currentColor",
      content: '""',
    },
  },
  "@keyframes ripple": {
    "0%": {
      transform: "scale(.8)",
      opacity: 1,
    },
    "100%": {
      transform: "scale(2.4)",
      opacity: 0,
    },
  },
}));

export const AdminTitles = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
}));

export const AdminName = styled(Typography)(() => ({
  fontFamily: "DM Sans",
  fontSize: "16px",
  fontWeight: 400,
  color: "#fff",
}));

export const AdminRole = styled(AdminName)(() => ({
  color: "#6C7293",
  fontSize: "12px",
}));

export const AdminMenu = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  paddingTop: "12px",
}));

export const AdminMenuItem = styled(Box)<AdminMenuItemProps>(
  ({ isactive }) => ({
    display: "flex",
    alignItems: "center",
    fontFamily: "DM Sans",
    padding: "1rem 0 1rem 2rem",
    gap: "10px",
    color: isactive ? "white" : "#6C7293",
    backgroundColor: isactive ? "#111113" : "transparent",
    cursor: "pointer",
    position: "relative",
    transition: "background-color 1s, color 0.3s",
    "&:hover": {
      backgroundColor: "#333",
      color: "white",
    },
    "&::before": isactive
      ? {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "3px",
          backgroundColor: "#D6FC3E",
          borderRadius: "5px",
        }
      : {},
  })
);

export const ActiveMenuItem = styled(AdminMenuItem)({
  backgroundColor: "#333",
  color: "#fff",
});

export const AdminIcon = styled(Box)(() => ({
  display: "flex",
  background: "#6C729333",
  borderRadius: "50%",
  height: "34px",
  width: "34px",
  justifyContent: "center",
  alignItems: "center",
}));
