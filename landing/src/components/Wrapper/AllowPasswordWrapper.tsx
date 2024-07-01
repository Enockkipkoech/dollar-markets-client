import React, { useContext, useState } from "react";
import { Wrapper } from "@/styles/common-styles";
import HeadMetaData from "@/components/headMetaData";
import {
  ALLOWED_PASSWORD,
  PasswordWrapperContext,
} from "../hooks/usePasswordWrapper";
import { ManagePassword, ManagePasswordBtn } from "../manage-password/style";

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
