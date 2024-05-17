import "@/styles/globals.css";
import type { AppProps } from "next/app";
import NoSSR from "react-no-ssr";
import { ReactElement, ReactNode } from "react";
import { NextPage } from "next";
import { Box } from "@mui/material";
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";

//uri: "https://bac8-41-72-200-174.ngrok-free.app/api/users/graphql",
// uri: "https://dollarmarkets.xyz/api/users/graphql",

const httpLink = new HttpLink({
  uri: "https://0a68-41-72-200-174.ngrok-free.app",
});

const authLink = new ApolloLink((operation, forward) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : "",
    },
  });
  return forward(operation);
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);
  return (
    <>
      <ApolloProvider client={client}>
        <Box sx={{ background: "" }}>
          <NoSSR>{getLayout(<Component {...pageProps} />)}</NoSSR>
        </Box>
      </ApolloProvider>
    </>
  );
}
