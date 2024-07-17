import config from "@/config/configs";
import "@/styles/globals.css";
import { darkTheme, Locale, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloProvider,
} from "@apollo/client";
import { useRouter } from "next/router";
import { WagmiProvider } from "wagmi";
import { ComponentType } from "react";

const prod = "https://api.dollarapp.me/graphql";
const local = "http://localhost:4000/graphql";

const httpLink = new HttpLink({ uri: prod });
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

interface AppWrapperProops {
  Component: ComponentType<any>;
  pageProps: any;
}
const AppWrapper: React.FC<AppWrapperProops> = ({ Component, pageProps }) => {
  return <Component {...pageProps} />;
};
export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter() as { locale: Locale };
  const queryClient = new QueryClient();

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider locale={locale} theme={darkTheme()}>
          <ApolloProvider client={client}>
            <AppWrapper Component={Component} pageProps={pageProps} />
          </ApolloProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
