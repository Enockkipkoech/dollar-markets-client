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
import { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";
import { AuthProvider } from "@/context/AuthProvider";
import { ThemeProvider } from "@/context/ThemeContext";
import CssBaseline from "@mui/material/CssBaseline";

// Define your different HttpLinks
const httpLink = new HttpLink({
  uri: "https://api.dollarapp.me/graphql",
});

// Auth link to add the token to headers
const authLink = new ApolloLink((operation, forward) => {
  const token: String | undefined = Cookies.get("token");

  if (token) {
    operation.setContext({
      headers: {
        authorization: `Bearer ${token}`,
      },
    });
    // that checks if the token is valid
    // query the current user to check if the token is valid
  } else {
    operation.setContext({
      headers: {},
    });
  }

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
      <ThemeProvider>
        <CssBaseline />
        <ApolloProvider client={client}>
          <AuthProvider>
            <Box>
              <Toaster />
              <NoSSR>{getLayout(<Component {...pageProps} />)}</NoSSR>
            </Box>
          </AuthProvider>
        </ApolloProvider>
      </ThemeProvider>
    </>
  );
}
