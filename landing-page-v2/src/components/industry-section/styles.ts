import { Box, styled } from "@mui/material";


export const IndustrySectionContainer = styled(Box)(() => ({
    width: "100%",
    height: "fit-content",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#131316",
    position: "relative",
    // padding: "20px",
}));

export const IndustryWrapper = styled(Box)(() => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
    justifyContent: "center",
    width: "100%",
    height: "auto",
    gap: "20px",
}));


export const IndustryTitle = styled(Box)(() => ({
    width: "100%",
    height: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "31px",
    color: "#FFFFFF",
    fontFamily: "Arial",
    h2: {
        color: "#F4F5F7",
        fontFamily: "DM Sans",
        fontSize: "16px",
        fontWeight: "400", 

    },
}));

export const IndustryCard = styled(Box)(() => ({
    width: "100%",
    height: "auto",
    borderRadius: "8px",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: "url('/industry-card-bg.png')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
}));

export const CardContent = styled(Box)(() => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
}));

export const CardTitle = styled(Box)(() => ({
    display: "flex",
    width: "100%",
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontWeight: "700",
    color: "#FFFFFF",
}));

export const CardBtn = styled(Box)(() => ({
    width: "100%",
    height: "31px",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D6FC3E",
    borderRadius: "3px",
    color: "#000000",
    fontSize: "12px",
    fontFamily: "Plus Jakarta Sans",
}));
