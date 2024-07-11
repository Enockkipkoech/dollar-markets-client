import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ApolloClient, InMemoryCache, HttpLink, ApolloProvider } from "@apollo/client";

const local = "http://localhost:4000/graphql";
const prod = "https://api.dollarapp.me/graphql";

const httpLink = new HttpLink({ uri: prod });
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <Component {...pageProps} />
    </ApolloProvider>
  );
}
