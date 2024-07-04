import React, { useContext, useState } from "react";
import { Wrapper } from "@/styles/common-styles";
import HeadMetaData from "@/components/headMetaData";
import {
  ALLOWED_PASSWORD,
  PasswordWrapperContext,
} from "../hooks/usePasswordWrapper";
import { ManagePassword, LockStyleTopWrapper, PasswordInputWrapper } from "../manage-password/style";
import Image from "next/image";
import { Box, Typography } from "@mui/material";

export default function AllowPasswordWrapper() {
  const [password, setPassword] = useState("");
  const context = useContext(PasswordWrapperContext);

  function submitPassword() {
    if (password === ALLOWED_PASSWORD) {
      context?.setIsAllowed(true);
    } else {
      alert("Invalid Password");
    }
  }
  return (
    <>
      <HeadMetaData />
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
    </>
  );
}
