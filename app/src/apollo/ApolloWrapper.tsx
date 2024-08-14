import React from "react";
import { ApolloProvider } from "@apollo/client";
import { useApollo } from "@/apollo/client";
import { getSession } from "@/utils/auth-lib";
import Cookies from "js-cookie";

export const ApolloWrapper = ({ children }: { children: React.ReactNode }) => {
  let token = getSession();

  console.log("Window Type: ", typeof window);
  if (typeof window === "undefined") {
    console.log("server -> ApolloWrapper: ", token);
    token = Cookies.get("token") || "";
  } else {
    token = localStorage.getItem("token") || "";
    console.log("client -> ApolloWrapper: ", token);
  }

  const client = useApollo(token || "");
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
