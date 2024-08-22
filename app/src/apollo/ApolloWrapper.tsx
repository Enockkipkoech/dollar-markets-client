import React from "react";
import { ApolloProvider } from "@apollo/client";
import { useApollo } from "@/apollo/client";
import { getSession } from "@/utils/auth-lib";
import Cookies from "js-cookie";

export const ApolloWrapper = ({ children }: { children: React.ReactNode }) => {
  let token = getSession();

  if (typeof window === "undefined") {
    // Server-side
    token = Cookies.get("token") || "";
  } else {
    // Client-side
    token = localStorage.getItem("token") || "";
  }

  const client = useApollo(token || "");
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
