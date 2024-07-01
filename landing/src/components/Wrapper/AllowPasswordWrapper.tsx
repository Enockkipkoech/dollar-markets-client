import React, { useContext, useState } from "react";
import { Wrapper } from "@/styles/common-styles";
import HeadMetaData from "@/components/headMetaData";
import {
  ALLOWED_PASSWORD,
  PasswordWrapperContext,
} from "../hooks/usePasswordWrapper";
import { ManagePassword, LockStyleTopWrapper } from "../manage-password/style";
import Image from "next/image";
import { Typography } from "@mui/material";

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
              Africa&apos;s first Super App for Growing & Making Money
            </Typography>
          </LockStyleTopWrapper>
          <div>
            <h1>Enter Password</h1>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password ..."
            />
            <button onClick={() => submitPassword()}>Login</button>
          </div>
        </ManagePassword>
      </Wrapper>
    </>
  );
}
