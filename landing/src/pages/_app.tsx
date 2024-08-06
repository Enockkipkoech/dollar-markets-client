import AllowPasswordWrapper from "@/components/Wrapper/AllowPasswordWrapper";
import PasswordWrapperProvider, {
  usePasswordWrapper,
} from "@/components/hooks/usePasswordWrapper";
import "@/styles/globals.css";
import { NextComponentType } from "next";
import type { AppProps } from "next/app";
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";
import Cookies from "js-cookie";

interface ProtectedComponentProps {
  Component: NextComponentType;
  pageProps: Record<string, any>;
}

const httpLink = new HttpLink({ uri: "https://api.dollarapp.me/graphql" });

const authLink = new ApolloLink((operation, forward) => {
  const token = Cookies.get("token");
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

function ProtectedComponent({ Component, pageProps }: ProtectedComponentProps) {
  const { isAllowed } = usePasswordWrapper();

  // return (
  //   <>{isAllowed ? <Component {...pageProps} /> : <AllowPasswordWrapper />}</>
  // );
  return <Component {...pageProps} />;
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <PasswordWrapperProvider>
        <ProtectedComponent Component={Component} pageProps={pageProps} />
      </PasswordWrapperProvider>
    </ApolloProvider>
  );
}
