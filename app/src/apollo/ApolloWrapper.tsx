import React from "react";
import { ApolloProvider } from "@apollo/client";
import { useApollo } from "@/apollo/client";
import { getSession } from "@/utils/auth-lib";

export const ApolloWrapper = ({ children }: { children: React.ReactNode }) => {
  let token = getSession();
  const client = useApollo(token || "");
  console.log("ApolloWrapper: ", token);
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
