export const NavWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "10px 20px",
  boxShadow: "0px 2px 4px 0px #00000013",
  position: "fixed",
  top: "0",
  left: "0",
  right: "0",
  zIndex: "100",
  backgroundColor: "#fff",
  ".logo": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer"
  },
  ".nav-links": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    ".nav-link": {
      fontSize: "14px",
      fontWeight: "500",
      color: "#252525",
      cursor: "pointer",
      transition: "all 0.3s",
      "&:hover": {
        color: "#0063F5"
      }
    }
  }
}));
