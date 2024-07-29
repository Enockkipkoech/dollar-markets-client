import DefaultLayout from "@/components/layouts";
import { Box, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/router";
import AuthLayout from "@/components/layouts/AuthLayout";

function AuthUser() {
  const router = useRouter();
  return (
    <AuthLayout pageTitle="Auth User">
      <Box sx={
        {
          display: "flex",
          flexDirection: "column",
          alignItems: "left",
          height: "100%",
          padding: "20px 15px 0 15px",
          position: "relative",
        }
      }>
        <Typography variant="h4">Get Started</Typography>
      </Box>
    </AuthLayout>
  );
}

export default AuthUser;
