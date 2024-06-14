import { Box, styled } from "@mui/material";

export const IconSectionContainer = styled(Box)(() => ({
    width: "100%",
    height: "fit-content",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
    position: "relative",
    border: "1px solid red",
    padding: "20px",
}));

export const IconSectionWrapper = styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    height: "auto",
    flexWrap: "wrap",
    gap: "20px",
}));

export const IconCover = styled(Box)(() => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "20%",
    height: "auto",
    gap: "10px",
    color: "#fff",

    h1: {
        fontSize: "12px",
        margin: "0",
        textAlign: "center",
    },
}));

export const IconBox = styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "48px",
    height: "48px",
    border: "1px solid #27282B",
    borderRadius: "8px",
    flexGrow: 1,
}));

export const IconImage = styled(Box)(() => ({
    display: "flex",
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
}));
