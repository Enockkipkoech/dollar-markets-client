import React, { useContext, useEffect, useState } from "react";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import {
  LockStyleTopWrapper,
  ManagePassword,
  PasswordInputWrapper,
  Wrapper,
} from "@/styles/manage-password/style";
import Cookies from "js-cookie";
import {
  ALLOWED_PASSWORD,
  PasswordWrapperContext,
} from "@/hooks/usePasswordWrapper";

export default function AllowPasswordWrapper() {
  const [password, setPassword] = useState("");
  const context = useContext(PasswordWrapperContext);
  const [loading, setLoading] = useState(true);

  function submitPassword() {
    console.log("submitPassword -> password", password);
    if (password === ALLOWED_PASSWORD) {
      console.log("Password is correct");
      context?.setIsAllowed(true);
      //allow user for one hour only
      Cookies.set("is_user_allowed", "true", { expires: 1 / 24 });
    } else {
      alert("Invalid Password");
    }
  }

  useEffect(() => {
    if (Cookies.get("is_user_allowed")) {
      context?.setIsAllowed(true);
    }
    setLoading(false);
  }, [context]);

  if (loading) {
    return <></>;
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // height: "100vh",
        position: "relative",
        background: "rgba(19, 19, 22, 0.9);",
      }}
    >
      <Wrapper>
        <ManagePassword>
          <LockStyleTopWrapper>
            <Image width={150} height={50} src="/logo1.svg" alt="lock" />
            <Typography variant="body1">
              Africa&apos;s Super App for Growing and Making Money
            </Typography>
          </LockStyleTopWrapper>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <PasswordInputWrapper>
              <label>Enter Passcode to proceed</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="****"
              />
            </PasswordInputWrapper>
            <button onClick={() => submitPassword()}>Login</button>
          </Box>
        </ManagePassword>
      </Wrapper>
    </Box>
  );
}
